//! Static collision masks exported from the client's actual map generator.
//! Runtime catalog edits use bounds-only fallback until their geometry has a
//! matching export; an old mask must never describe a different map.

use serde::Deserialize;
use serde_json::{Map, Value};
use sha2::{Digest, Sha256};
use std::{
    cmp::Ordering,
    collections::{BinaryHeap, HashMap},
    sync::{Arc, OnceLock},
};

const GEOMETRY_KEYS: [&str; 6] = ["w", "h", "seed", "biome", "openEdge", "features"];
const MAX_MAP_DIMENSION: usize = 1024;
const MAX_MAP_CELLS: usize = 1024 * 1024;
const MAX_SEARCH_NODES: usize = 6000;
const EPSILON: f64 = 1e-9;
type Point = (f64, f64);

#[derive(Clone, Debug)]
pub struct MapTerrain {
    width: usize,
    height: usize,
    blocked_bits: Arc<[u8]>,
}

#[derive(Deserialize)]
struct GeneratedCache {
    version: u32,
    maps: HashMap<String, GeneratedMap>,
}

#[derive(Deserialize)]
#[serde(rename_all = "camelCase")]
struct GeneratedMap {
    w: usize,
    h: usize,
    geometry_sha256: String,
    blocked_bits: String,
}

struct CachedTerrain {
    geometry_sha256: String,
    terrain: MapTerrain,
}

fn decode_cache(source: &str) -> HashMap<String, CachedTerrain> {
    let cache: GeneratedCache = match serde_json::from_str(source) {
        Ok(cache) => cache,
        Err(error) => {
            tracing::warn!(%error, "Could not decode generated terrain masks; using map bounds");
            return HashMap::new();
        }
    };
    if cache.version != 1 {
        tracing::warn!(
            version = cache.version,
            "Unknown terrain mask version; using map bounds"
        );
        return HashMap::new();
    }
    let mut decoded = HashMap::with_capacity(cache.maps.len());
    for (map_id, entry) in cache.maps {
        let cells = entry.w.checked_mul(entry.h);
        if entry.w == 0
            || entry.h == 0
            || entry.w > MAX_MAP_DIMENSION
            || entry.h > MAX_MAP_DIMENSION
            || cells.is_none_or(|cells| cells > MAX_MAP_CELLS)
        {
            tracing::warn!(%map_id, "Invalid terrain mask dimensions; using map bounds");
            continue;
        }
        let bytes = (cells.unwrap() + 7) / 8;
        if entry.blocked_bits.len() != bytes * 2 {
            tracing::warn!(%map_id, "Invalid terrain mask length; using map bounds");
            continue;
        }
        let blocked_bits = match hex::decode(&entry.blocked_bits) {
            Ok(bits) => bits,
            Err(error) => {
                tracing::warn!(%map_id, %error, "Invalid terrain mask bits; using map bounds");
                continue;
            }
        };
        decoded.insert(
            map_id,
            CachedTerrain {
                geometry_sha256: entry.geometry_sha256,
                terrain: MapTerrain {
                    width: entry.w,
                    height: entry.h,
                    blocked_bits: blocked_bits.into(),
                },
            },
        );
    }
    decoded
}

fn generated_cache() -> &'static HashMap<String, CachedTerrain> {
    static CACHE: OnceLock<HashMap<String, CachedTerrain>> = OnceLock::new();
    CACHE.get_or_init(|| decode_cache(include_str!("map_terrain.generated.json")))
}

fn canonical_geometry_value(value: &Value) -> Value {
    match value {
        Value::Object(object) => {
            let mut keys: Vec<_> = object.keys().collect();
            keys.sort_unstable();
            let mut sorted = Map::new();
            for key in keys {
                sorted.insert(key.clone(), canonical_geometry_value(&object[key]));
            }
            Value::Object(sorted)
        }
        Value::Array(array) => Value::Array(array.iter().map(canonical_geometry_value).collect()),
        Value::Number(number) if number.is_f64() => {
            let value = number.as_f64().unwrap();
            // JSON.stringify emits exactly integral JS numbers without ".0".
            // The exclusive upper bounds avoid saturating casts at 2^63/2^64.
            if value.fract() == 0.0 {
                if value >= 0.0 && value < u64::MAX as f64 {
                    return Value::from(value as u64);
                }
                if value < 0.0 && value >= i64::MIN as f64 {
                    return Value::from(value as i64);
                }
            }
            Value::Number(number.clone())
        }
        _ => value.clone(),
    }
}

fn geometry_fingerprint(map: &Value) -> Option<String> {
    let source = map.as_object()?;
    let mut geometry = Map::new();
    for key in GEOMETRY_KEYS {
        if let Some(value) = source.get(key) {
            geometry.insert(key.to_owned(), value.clone());
        }
    }
    let canonical = canonical_geometry_value(&Value::Object(geometry));
    let serialized = serde_json::to_vec(&canonical).ok()?;
    Some(hex::encode(Sha256::digest(serialized)))
}

pub fn load_terrain(maps: &HashMap<String, Value>) -> HashMap<String, MapTerrain> {
    let cache = generated_cache();
    let mut terrain = HashMap::new();
    for (map_id, definition) in maps {
        let Some(cached) = cache.get(map_id) else {
            continue;
        };
        let actual = geometry_fingerprint(definition);
        if actual.as_deref() != Some(cached.geometry_sha256.as_str()) {
            tracing::warn!(%map_id, "Map geometry differs from generated terrain; using map bounds");
            continue;
        }
        terrain.insert(map_id.clone(), cached.terrain.clone());
    }
    terrain
}

#[derive(Clone, Copy)]
struct SearchNode {
    cost: f64,
    parent: Option<usize>,
    closed: bool,
}

#[derive(Clone, Copy, PartialEq)]
struct OpenNode {
    index: usize,
    cost: f64,
    estimate: f64,
}

impl Eq for OpenNode {}

impl Ord for OpenNode {
    fn cmp(&self, other: &Self) -> Ordering {
        // BinaryHeap is a max heap; lower estimated cost is popped first.
        other
            .estimate
            .total_cmp(&self.estimate)
            .then_with(|| other.cost.total_cmp(&self.cost))
            .then_with(|| other.index.cmp(&self.index))
    }
}

impl PartialOrd for OpenNode {
    fn partial_cmp(&self, other: &Self) -> Option<Ordering> {
        Some(self.cmp(other))
    }
}

impl MapTerrain {
    fn cell_clear(&self, x: f64, y: f64) -> bool {
        if x < 0.0 || y < 0.0 || x >= self.width as f64 || y >= self.height as f64 {
            return false;
        }
        let index = y as usize * self.width + x as usize;
        self.blocked_bits[index >> 3] & (1 << (index & 7)) == 0
    }

    /// Match the client's four floored footprint corners, including its
    /// out-of-bounds-as-blocked rule, rather than checking the center alone.
    pub fn can_occupy(&self, x: f64, y: f64, radius: f64) -> bool {
        if !x.is_finite() || !y.is_finite() || !radius.is_finite() || radius < 0.0 {
            return false;
        }
        let left = (x - radius).floor();
        let right = (x + radius).floor();
        let top = (y - radius).floor();
        let bottom = (y + radius).floor();
        self.cell_clear(left, top)
            && self.cell_clear(right, top)
            && self.cell_clear(left, bottom)
            && self.cell_clear(right, bottom)
    }

    /// Visit every cell crossed by one footprint corner. Positive movement
    /// enters the next floored cell at the boundary; negative movement does so
    /// immediately after it. At mixed-direction grid corners those are two
    /// different cells, both of which must be clear.
    fn corner_can_travel(&self, from: Point, to: Point) -> bool {
        let (mut x, mut y) = (from.0.floor() as i32, from.1.floor() as i32);
        let (end_x, end_y) = (to.0.floor() as i32, to.1.floor() as i32);
        let (dx, dy) = (to.0 - from.0, to.1 - from.1);
        let step_x = if dx > 0.0 {
            1
        } else if dx < 0.0 {
            -1
        } else {
            0
        };
        let step_y = if dy > 0.0 {
            1
        } else if dy < 0.0 {
            -1
        } else {
            0
        };
        // Every event advances at least one cell toward the endpoint. The
        // endpoint floors also prevent stepping past a negative-direction
        // boundary whose exact endpoint still belongs to the current cell.
        let crossings = x.abs_diff(end_x) as usize + y.abs_diff(end_y) as usize;
        for _ in 0..crossings {
            if x == end_x && y == end_y {
                return true;
            }
            let tx = if x == end_x {
                f64::INFINITY
            } else {
                let boundary = x + i32::from(step_x > 0);
                (f64::from(boundary) - from.0) / dx
            };
            let ty = if y == end_y {
                f64::INFINITY
            } else {
                let boundary = y + i32::from(step_y > 0);
                (f64::from(boundary) - from.1) / dy
            };
            let cross_x = tx <= ty;
            let cross_y = ty <= tx;
            let boundary_x = x + i32::from(cross_x && step_x > 0);
            let boundary_y = y + i32::from(cross_y && step_y > 0);
            if !self.cell_clear(f64::from(boundary_x), f64::from(boundary_y)) {
                return false;
            }
            if cross_x {
                x += step_x;
            }
            if cross_y {
                y += step_y;
            }
            if !self.cell_clear(f64::from(x), f64::from(y)) {
                return false;
            }
        }
        x == end_x && y == end_y
    }

    /// Check the continuous segment using the client's four floored corners,
    /// without sampling over short collisions near a blocked tile's corner.
    pub fn can_travel(&self, from: Point, to: Point, radius: f64) -> bool {
        if !self.can_occupy(from.0, from.1, radius) || !self.can_occupy(to.0, to.1, radius) {
            return false;
        }
        for offset_x in [-radius, radius] {
            for offset_y in [-radius, radius] {
                if !self.corner_can_travel(
                    (from.0 + offset_x, from.1 + offset_y),
                    (to.0 + offset_x, to.1 + offset_y),
                ) {
                    return false;
                }
            }
        }
        true
    }

    fn center(&self, index: usize) -> Point {
        (
            (index % self.width) as f64 + 0.5,
            (index / self.width) as f64 + 0.5,
        )
    }

    fn start_node(&self, from: Point, radius: f64) -> Option<usize> {
        let x = from.0.floor() as i32;
        let y = from.1.floor() as i32;
        let mut nearest = None;
        let mut nearest_distance = f64::INFINITY;
        // Usually the containing tile center is reachable. The fixed local
        // neighborhood also handles a larger footprint without scanning a map.
        for dy in -1..=1 {
            for dx in -1..=1 {
                let nx = x + dx;
                let ny = y + dy;
                if nx < 0 || ny < 0 || nx >= self.width as i32 || ny >= self.height as i32 {
                    continue;
                }
                let index = ny as usize * self.width + nx as usize;
                let center = self.center(index);
                let distance = (center.0 - from.0).hypot(center.1 - from.1);
                if distance < nearest_distance && self.can_travel(from, center, radius) {
                    nearest = Some(index);
                    nearest_distance = distance;
                }
            }
        }
        nearest
    }

    fn goal_from(&self, from: Point, target: Point, radius: f64, stop: f64) -> Option<Point> {
        let distance = (target.0 - from.0).hypot(target.1 - from.1);
        if distance <= stop + EPSILON {
            return Some(from);
        }
        // A nearby tile center may connect to the exact stopping point. This
        // handles non-centered targets and stop distances smaller than a tile.
        if distance > stop + std::f64::consts::SQRT_2 {
            return None;
        }
        let endpoint = stopping_point(from, target, stop);
        self.can_travel(from, endpoint, radius).then_some(endpoint)
    }

    fn route_waypoint(&self, from: Point, target: Point, radius: f64, stop: f64) -> Option<Point> {
        let root = self.start_node(from, radius)?;
        let heuristic =
            |point: Point| ((target.0 - point.0).hypot(target.1 - point.1) - stop).max(0.0);
        let start_cost = (self.center(root).0 - from.0).hypot(self.center(root).1 - from.1);
        let mut nodes = HashMap::with_capacity(128);
        nodes.insert(
            root,
            SearchNode {
                cost: start_cost,
                parent: None,
                closed: false,
            },
        );
        let mut open = BinaryHeap::new();
        open.push(OpenNode {
            index: root,
            cost: start_cost,
            estimate: start_cost + heuristic(self.center(root)),
        });
        while let Some(entry) = open.pop() {
            let cost = {
                let node = nodes.get_mut(&entry.index)?;
                if node.closed || entry.cost > node.cost + EPSILON {
                    continue;
                }
                node.closed = true;
                node.cost
            };
            let point = self.center(entry.index);
            if let Some(goal) = self.goal_from(point, target, radius, stop) {
                let mut cursor = entry.index;
                let mut first_waypoint = goal;
                while let Some(parent) = nodes.get(&cursor)?.parent {
                    first_waypoint = self.center(cursor);
                    cursor = parent;
                }
                if self.can_travel(from, first_waypoint, radius) {
                    return Some(first_waypoint);
                }
                let root_center = self.center(cursor);
                return self
                    .can_travel(from, root_center, radius)
                    .then_some(root_center);
            }
            let x = (entry.index % self.width) as i32;
            let y = (entry.index / self.width) as i32;
            for dy in -1..=1 {
                for dx in -1..=1 {
                    if dx == 0 && dy == 0 {
                        continue;
                    }
                    let nx = x + dx;
                    let ny = y + dy;
                    if nx < 0 || ny < 0 || nx >= self.width as i32 || ny >= self.height as i32 {
                        continue;
                    }
                    let next = ny as usize * self.width + nx as usize;
                    if nodes.get(&next).is_some_and(|node| node.closed) {
                        continue;
                    }
                    if dx != 0
                        && dy != 0
                        && (!self.can_occupy(point.0 + dx as f64, point.1, radius)
                            || !self.can_occupy(point.0, point.1 + dy as f64, radius))
                    {
                        continue;
                    }
                    let next_point = self.center(next);
                    if !self.can_travel(point, next_point, radius) {
                        continue;
                    }
                    let next_cost = cost + (dx as f64).hypot(dy as f64);
                    if let Some(existing) = nodes.get(&next) {
                        if next_cost + EPSILON >= existing.cost {
                            continue;
                        }
                    } else if nodes.len() >= MAX_SEARCH_NODES {
                        continue;
                    }
                    nodes.insert(
                        next,
                        SearchNode {
                            cost: next_cost,
                            parent: Some(entry.index),
                            closed: false,
                        },
                    );
                    open.push(OpenNode {
                        index: next,
                        cost: next_cost,
                        estimate: next_cost + heuristic(next_point),
                    });
                }
            }
        }
        None
    }

    /// Return one continuous, budget-limited step. Static routing never moves a
    /// body directly to its destination, and dynamic contacts remain caller-owned.
    pub fn steer_toward(
        &self,
        from: Point,
        target: Point,
        max_step: f64,
        radius: f64,
        stop_distance: f64,
    ) -> Option<Point> {
        if ![
            from.0,
            from.1,
            target.0,
            target.1,
            max_step,
            radius,
            stop_distance,
        ]
        .iter()
        .all(|value| value.is_finite())
            || max_step < 0.0
            || stop_distance < 0.0
            || !self.can_occupy(from.0, from.1, radius)
        {
            return None;
        }
        let distance = (target.0 - from.0).hypot(target.1 - from.1);
        if !distance.is_finite() {
            return None;
        }
        if distance <= stop_distance + EPSILON || max_step == 0.0 {
            return Some(from);
        }
        let endpoint = stopping_point(from, target, stop_distance);
        let waypoint = if self.can_travel(from, endpoint, radius) {
            endpoint
        } else {
            self.route_waypoint(from, target, radius, stop_distance)?
        };
        let length = (waypoint.0 - from.0).hypot(waypoint.1 - from.1);
        if length <= EPSILON {
            return Some(from);
        }
        let fraction = (max_step / length).min(1.0);
        let next = (
            from.0 + (waypoint.0 - from.0) * fraction,
            from.1 + (waypoint.1 - from.1) * fraction,
        );
        self.can_travel(from, next, radius).then_some(next)
    }
}

fn stopping_point(from: Point, target: Point, stop: f64) -> Point {
    let dx = target.0 - from.0;
    let dy = target.1 - from.1;
    let distance = dx.hypot(dy);
    let fraction = ((distance - stop).max(0.0) / distance.max(EPSILON)).min(1.0);
    (from.0 + dx * fraction, from.1 + dy * fraction)
}

#[cfg(test)]
mod tests {
    use super::*;
    use serde_json::json;

    fn terrain(width: usize, height: usize, blocked: &[(usize, usize)]) -> MapTerrain {
        let mut bits = vec![0_u8; (width * height + 7) / 8];
        for &(x, y) in blocked {
            let index = y * width + x;
            bits[index >> 3] |= 1 << (index & 7);
        }
        MapTerrain {
            width,
            height,
            blocked_bits: bits.into(),
        }
    }

    #[test]
    fn sm_tinh_lien_footprint_rejects_reported_tree_overlap() {
        let terrain = &generated_cache()["smTinhLien"].terrain;
        let point = (24.810887229654032, 8.554829286340263);
        assert!(terrain.can_occupy(point.0, point.1, 0.0));
        assert!(!terrain.can_occupy(point.0, point.1, 0.3));
        assert!(terrain.can_occupy(24.22, 8.47, 0.3));
        assert!(terrain.can_occupy(42.81, 8.55, 0.3));
    }

    #[test]
    fn body_corners_reject_bounds_and_nonfinite_inputs() {
        let terrain = terrain(4, 4, &[]);
        assert!(terrain.can_occupy(0.3, 0.3, 0.3));
        assert!(!terrain.can_occupy(0.29, 0.3, 0.3));
        assert!(!terrain.can_occupy(3.7, 2.0, 0.3));
        assert!(!terrain.can_occupy(f64::NAN, 2.0, 0.3));
        assert!(!terrain.can_occupy(2.0, 2.0, -0.3));
    }

    #[test]
    fn swept_movement_cannot_cross_a_wall_between_clear_endpoints() {
        let terrain = terrain(8, 5, &[(3, 0), (3, 1), (3, 2), (3, 3), (3, 4)]);
        let from = (1.5, 2.5);
        let to = (6.5, 2.5);
        assert!(terrain.can_occupy(from.0, from.1, 0.3));
        assert!(terrain.can_occupy(to.0, to.1, 0.3));
        assert!(!terrain.can_travel(from, to, 0.3));
        assert_eq!(terrain.steer_toward(from, to, 0.2, 0.3, 0.0), None);
    }

    #[test]
    fn swept_corners_cannot_clip_a_tile_between_clear_samples() {
        let reported = terrain(3, 3, &[(1, 1)]);
        assert!(!reported.can_travel((0.64, 0.78), (0.83, 0.59), 0.3));
        assert!(!reported.can_travel((0.83, 0.59), (0.64, 0.78), 0.3));
        let terrain = terrain(5, 5, &[(2, 2)]);
        for flip_x in [false, true] {
            for flip_y in [false, true] {
                let reflect = |point: Point| {
                    (
                        if flip_x { 5.0 - point.0 } else { point.0 },
                        if flip_y { 5.0 - point.1 } else { point.1 },
                    )
                };
                let from = reflect((1.64, 1.78));
                let to = reflect((1.83, 1.59));
                assert!(terrain.can_occupy(from.0, from.1, 0.3));
                assert!(terrain.can_occupy(to.0, to.1, 0.3));
                assert!(
                    !terrain.can_travel(from, to, 0.3),
                    "Clipped {from:?} -> {to:?}"
                );
                assert!(
                    !terrain.can_travel(to, from, 0.3),
                    "Clipped {to:?} -> {from:?}"
                );
                let clear_from = reflect((1.64, 1.74));
                let clear_to = reflect((1.79, 1.59));
                assert!(terrain.can_travel(clear_from, clear_to, 0.3));
                assert!(terrain.can_travel(clear_to, clear_from, 0.3));
            }
        }
    }

    #[test]
    fn swept_grid_corner_touches_preserve_floor_semantics_in_both_directions() {
        let touched = terrain(3, 3, &[(1, 1)]);
        let from = (0.5, 1.5);
        let to = (1.5, 0.5);
        assert!(!touched.can_travel(from, to, 0.0));
        assert!(!touched.can_travel(to, from, 0.0));
        // The opposite cell is never occupied, even at the exact grid corner.
        let untouched = terrain(3, 3, &[(0, 0)]);
        assert!(untouched.can_travel(from, to, 0.0));
        assert!(untouched.can_travel(to, from, 0.0));
        // Equal-sign crossings enter only the diagonal cell, not either side.
        let diagonal = terrain(3, 3, &[(1, 0), (0, 1)]);
        assert!(diagonal.can_travel((0.5, 0.5), (1.5, 1.5), 0.0));
        assert!(diagonal.can_travel((1.5, 1.5), (0.5, 0.5), 0.0));
        // Ending on a boundary while moving left must not enter its left cell.
        let boundary = terrain(3, 3, &[(0, 1)]);
        assert!(boundary.can_travel((1.5, 1.5), (1.0, 1.5), 0.0));
        assert!(boundary.can_travel((1.0, 1.5), (1.5, 1.5), 0.0));
        assert!(boundary.can_travel((1.0, 1.0), (1.0, 2.0), 0.0));
    }

    #[test]
    fn swept_near_corner_crossings_do_not_round_away_short_blocked_intervals() {
        let terrain = terrain(3, 3, &[(1, 1)]);
        let offset = 2.0_f64.powi(-40);
        for (sign, clear) in [(-1.0, true), (1.0, false)] {
            let from = (0.5, 1.5 + sign * offset);
            let to = (1.5, 0.5 + sign * offset);
            assert_eq!(terrain.can_travel(from, to, 0.0), clear);
            assert_eq!(terrain.can_travel(to, from, 0.0), clear);
        }
    }

    #[test]
    fn routing_cannot_cut_between_diagonally_touching_obstacles() {
        let terrain = terrain(2, 2, &[(1, 0), (0, 1)]);
        let from = (0.5, 0.5);
        let target = (1.5, 1.5);
        assert!(!terrain.can_travel(from, target, 0.3));
        assert_eq!(terrain.steer_toward(from, target, 1.0, 0.3, 0.0), None);
    }

    #[test]
    fn route_around_tree_preserves_every_step_budget() {
        let terrain = terrain(9, 7, &[(4, 3)]);
        let target: Point = (7.5, 3.5);
        let mut position: Point = (1.5, 3.5);
        let mut went_around = false;
        for _ in 0..120 {
            if (target.0 - position.0).hypot(target.1 - position.1) <= 0.4 + EPSILON {
                break;
            }
            let next = terrain
                .steer_toward(position, target, 0.23, 0.3, 0.4)
                .unwrap();
            assert!((next.0 - position.0).hypot(next.1 - position.1) <= 0.23 + EPSILON);
            assert!(terrain.can_travel(position, next, 0.3));
            went_around |= (next.1 - 3.5).abs() > 0.5;
            position = next;
        }
        assert!(went_around);
        assert!((target.0 - position.0).hypot(target.1 - position.1) <= 0.4 + EPSILON);
    }

    #[test]
    fn sm_tinh_lien_routes_from_spawn_around_lake_to_clear_target() {
        let terrain = &generated_cache()["smTinhLien"].terrain;
        let mut position: Point = (36.0, 10.5);
        let target: Point = (24.22, 8.47);
        let stop_distance = 0.15;
        assert!(!terrain.can_travel(position, target, 0.3));
        for _ in 0..400 {
            if (target.0 - position.0).hypot(target.1 - position.1) <= stop_distance + EPSILON {
                break;
            }
            let next = terrain
                .steer_toward(position, target, 0.368, 0.3, stop_distance)
                .expect("The canonical lake bridge route must remain reachable");
            assert!((next.0 - position.0).hypot(next.1 - position.1) <= 0.368 + EPSILON);
            assert!(terrain.can_travel(position, next, 0.3));
            position = next;
        }
        assert!(
            (target.0 - position.0).hypot(target.1 - position.1) <= stop_distance + EPSILON,
            "Lake route stopped early at {position:?}"
        );
    }

    #[test]
    fn direct_steps_stop_in_range_without_spending_extra_distance() {
        let terrain = terrain(9, 7, &[]);
        let from = (1.5, 3.5);
        let target = (7.5, 3.5);
        assert_eq!(
            terrain.steer_toward(from, target, 0.25, 0.3, 1.0),
            Some((1.75, 3.5))
        );
        assert_eq!(
            terrain.steer_toward(from, target, 20.0, 0.3, 1.0),
            Some((6.5, 3.5))
        );
        assert_eq!(
            terrain.steer_toward((6.5, 3.5), target, 0.25, 0.3, 1.0),
            Some((6.5, 3.5))
        );
    }

    #[test]
    fn fingerprint_sorts_nested_geometry_and_normalizes_integral_floats() {
        let integers = json!({"w":50,"h":38,"seed":1302,"features":[{"y":8,"x":24,"pts":[[1,2.5]]}],"spawn":[1,2]});
        let floats = json!({"features":[{"pts":[[1.0,2.5]],"x":24.0,"y":8.0}],"seed":1302.0,"h":38.0,"w":50.0,"spawn":[8,9],"name":"ignored"});
        assert_eq!(
            geometry_fingerprint(&integers),
            geometry_fingerprint(&floats)
        );
        let mut changed = floats;
        changed["features"][0]["x"] = json!(25);
        assert_ne!(
            geometry_fingerprint(&integers),
            geometry_fingerprint(&changed)
        );
    }

    #[test]
    fn mismatched_source_fingerprint_skips_the_cached_mask() {
        let maps = HashMap::from([("smTinhLien".into(), json!({"w":50,"h":38,"seed":-1}))]);
        assert!(!load_terrain(&maps).contains_key("smTinhLien"));
    }

    #[test]
    fn authoritative_full_and_override_catalogs_match_all_masks_and_spawns() {
        let documents = crate::catalog::test_documents();
        let full = &documents["tkl_full_maps_monsters_quests_npcs"];
        let overrides = documents
            .get("maps")
            .cloned()
            .unwrap_or_else(|| json!({"maps": full["maps"].clone()}));
        let extract_maps = |document: &Value| -> HashMap<String, Value> {
            document
                .get("maps")
                .unwrap_or(document)
                .as_object()
                .unwrap()
                .iter()
                .map(|(id, definition)| (id.clone(), definition.clone()))
                .collect()
        };
        assert_eq!(generated_cache().len(), 69);
        for (label, maps) in [
            ("full", extract_maps(full)),
            ("override", extract_maps(&overrides)),
        ] {
            let terrain = load_terrain(&maps);
            for map_id in generated_cache().keys() {
                let definition = maps
                    .get(map_id)
                    .unwrap_or_else(|| panic!("Missing {label} catalog map {map_id}"));
                let mask = terrain
                    .get(map_id)
                    .unwrap_or_else(|| panic!("Terrain fingerprint mismatch for {label}/{map_id}"));
                let spawn = definition["spawn"].as_array().unwrap();
                assert!(
                    mask.can_occupy(spawn[0].as_f64().unwrap(), spawn[1].as_f64().unwrap(), 0.3),
                    "Canonical spawn footprint is blocked for {label}/{map_id}"
                );
            }
            assert!(terrain.contains_key("smTinhLien"));
        }
    }

    #[test]
    fn malformed_mask_dimensions_are_rejected_before_allocating_tiles() {
        let source = json!({"version":1,"maps":{"huge":{"w":1000000,"h":1000000,"geometrySha256":"invalid","blockedBits":""}}});
        assert!(decode_cache(&source.to_string()).is_empty());
    }
}
