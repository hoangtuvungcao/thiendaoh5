//! Swept foot-circle movement shared with the browser's actorMovement.js.
//! Cosmetic sprite bounds do not affect movement or melee reach.

use std::collections::HashMap;

pub const PLAYER_BODY_RADIUS: f64 = 0.3;
pub const MONSTER_BODY_RADIUS: f64 = 0.3;
pub const BOSS_BODY_RADIUS: f64 = 0.6;
const EPSILON: f64 = 1e-9;
const CONTACT_GAP: f64 = 1e-4;
const MAX_CONTACTS: usize = 3;

pub fn actor_body_radius(boss: bool) -> f64 {
    if boss {
        BOSS_BODY_RADIUS
    } else {
        MONSTER_BODY_RADIUS
    }
}

#[derive(Clone, Copy, Debug)]
pub struct ActorBody {
    pub x: f64,
    pub y: f64,
    pub radius: f64,
}

impl ActorBody {
    fn valid(self) -> bool {
        self.x.is_finite() && self.y.is_finite() && self.radius.is_finite() && self.radius >= 0.0
    }
}

/// Centers are stored once. Source indices let callers omit the moving actor
/// without allocating/cloning entity IDs for every local query.
pub struct ActorBodyIndex {
    bodies: Vec<ActorBody>,
    cells: HashMap<(i32, i32), Vec<usize>>,
    body_cells: Vec<Option<(i32, i32)>>,
    max_radius: f64,
}

impl ActorBodyIndex {
    pub fn new(bodies: Vec<ActorBody>) -> Self {
        let mut index = Self {
            bodies: Vec::new(),
            cells: HashMap::new(),
            body_cells: Vec::new(),
            max_radius: 0.0,
        };
        index.rebuild(bodies);
        index
    }

    pub fn rebuild(&mut self, bodies: Vec<ActorBody>) {
        self.bodies = bodies;
        self.cells.clear();
        self.body_cells = vec![None; self.bodies.len()];
        self.max_radius = 0.0;
        for index in 0..self.bodies.len() {
            self.insert(index);
        }
    }

    fn insert(&mut self, index: usize) {
        let body = self.bodies[index];
        if !body.valid() {
            self.body_cells[index] = None;
            return;
        }
        let cell = ((body.x / 2.0).floor() as i32, (body.y / 2.0).floor() as i32);
        self.cells.entry(cell).or_default().push(index);
        self.body_cells[index] = Some(cell);
        self.max_radius = self.max_radius.max(body.radius);
    }

    pub fn update(&mut self, index: usize, body: ActorBody) {
        if index >= self.bodies.len() {
            return;
        }
        if let Some(key) = self.body_cells[index] {
            if let Some(cell) = self.cells.get_mut(&key) {
                cell.retain(|&entry| entry != index);
                if cell.is_empty() {
                    self.cells.remove(&key);
                }
            }
        }
        self.bodies[index] = body;
        self.insert(index);
    }

    pub fn nearby(
        &self,
        from: (f64, f64),
        to: (f64, f64),
        radius: f64,
        exclude: Option<usize>,
    ) -> Vec<ActorBody> {
        if ![from.0, from.1, to.0, to.1, radius]
            .iter()
            .all(|value| value.is_finite())
        {
            return Vec::new();
        }
        let radius = radius.max(0.0);
        // A tangent may leave the original segment's AABB. All positions
        // within the move's distance budget must remain in the broad phase.
        let travel = (to.0 - from.0).hypot(to.1 - from.1);
        let padding = travel + radius + self.max_radius + CONTACT_GAP;
        let min_x = ((from.0 - padding) / 2.0).floor() as i32;
        let min_y = ((from.1 - padding) / 2.0).floor() as i32;
        let max_x = ((from.0 + padding) / 2.0).floor() as i32;
        let max_y = ((from.1 + padding) / 2.0).floor() as i32;
        let mut result = Vec::new();
        let mut collect = |index: usize| {
            let body = self.bodies[index];
            let reach = travel + radius + body.radius + CONTACT_GAP;
            if Some(index) != exclude
                && body.valid()
                && body.x >= from.0 - reach
                && body.x <= from.0 + reach
                && body.y >= from.1 - reach
                && body.y <= from.1 + reach
            {
                result.push(body);
            }
        };
        let count = (i64::from(max_x) - i64::from(min_x) + 1)
            .saturating_mul(i64::from(max_y) - i64::from(min_y) + 1);
        // Bound malformed/teleport-sized queries as well as ordinary steps.
        if count > 4096 {
            for index in 0..self.bodies.len() {
                collect(index);
            }
        } else {
            for x in min_x..=max_x {
                for y in min_y..=max_y {
                    if let Some(cell) = self.cells.get(&(x, y)) {
                        for &index in cell {
                            collect(index);
                        }
                    }
                }
            }
        }
        result
    }
}

/// Only the moving body changes position. Other bodies never get pushed.
/// Existing overlaps permit outward/tangent escape without a forced jump.
/// Static terrain can reject each accepted point using `can_occupy`.
pub fn resolve_actor_movement(
    from: (f64, f64),
    to: (f64, f64),
    radius: f64,
    bodies: &[ActorBody],
    mut can_occupy: impl FnMut(f64, f64) -> bool,
) -> (f64, f64) {
    if ![from.0, from.1, to.0, to.1]
        .iter()
        .all(|value| value.is_finite())
    {
        return from;
    }
    let radius = if radius.is_finite() {
        radius.max(0.0)
    } else {
        PLAYER_BODY_RADIUS
    };
    let (mut x, mut y) = from;
    let (mut dx, mut dy) = (to.0 - from.0, to.1 - from.1);
    for _ in 0..MAX_CONTACTS {
        let length_squared = dx * dx + dy * dy;
        if !length_squared.is_finite() {
            break;
        }
        if length_squared <= EPSILON * EPSILON {
            break;
        }
        let (mut fraction, mut normal_x, mut normal_y) = (1.0, 0.0, 0.0);
        let mut collided = false;
        let mut contact_body: Option<ActorBody> = None;
        for &body in bodies {
            if !body.valid() {
                continue;
            }
            let offset_x = x - body.x;
            let offset_y = y - body.y;
            let separation_squared = offset_x * offset_x + offset_y * offset_y;
            let reach = radius + body.radius + CONTACT_GAP;
            let outside = separation_squared - reach * reach;
            let inward = offset_x * dx + offset_y * dy;
            if inward >= -EPSILON {
                continue;
            }
            let mut hit = 0.0;
            if outside > EPSILON {
                let discriminant = inward * inward - length_squared * outside;
                if discriminant < 0.0 {
                    continue;
                }
                hit = (-inward - discriminant.sqrt()) / length_squared;
                if hit < 0.0 || hit > fraction {
                    continue;
                }
            }
            if hit > fraction {
                continue;
            }
            if let Some(contact) = contact_body {
                if hit == fraction
                    && (body.x > contact.x
                        || (body.x == contact.x
                            && (body.y > contact.y
                                || (body.y == contact.y && body.radius >= contact.radius))))
                {
                    continue;
                }
            }
            let hit_x = offset_x + dx * hit;
            let hit_y = offset_y + dy * hit;
            let normal_length = hit_x.hypot(hit_y);
            if normal_length <= EPSILON {
                continue;
            }
            fraction = hit;
            normal_x = hit_x / normal_length;
            normal_y = hit_y / normal_length;
            collided = true;
            contact_body = Some(body);
        }
        let next_x = x + dx * fraction;
        let next_y = y + dy * fraction;
        if !can_occupy(next_x, next_y) {
            break;
        }
        x = next_x;
        y = next_y;
        if !collided {
            break;
        }
        dx *= 1.0 - fraction;
        dy *= 1.0 - fraction;
        let into_body = (dx * normal_x + dy * normal_y).min(0.0);
        dx -= normal_x * into_body;
        dy -= normal_y * into_body;
    }
    (x, y)
}

#[cfg(test)]
mod tests {
    use super::*;

    fn body(x: f64, y: f64) -> ActorBody {
        ActorBody { x, y, radius: 0.3 }
    }

    fn step(from: (f64, f64), to: (f64, f64), bodies: &[ActorBody]) -> (f64, f64) {
        resolve_actor_movement(from, to, PLAYER_BODY_RADIUS, bodies, |_, _| true)
    }

    #[test]
    fn sweep_stops_fast_steps_before_crossing_another_actor() {
        let result = step((0.0, 0.0), (10.0, 0.0), &[body(5.0, 0.0)]);
        assert!((result.0 - 4.3999).abs() < 1e-7);
        assert_eq!(result.1, 0.0);
    }

    #[test]
    fn diagonal_contact_slides_without_overlap_or_extra_speed() {
        let obstacle = body(1.0, 0.0);
        let result = step((0.0, 0.0), (2.0, 1.0), &[obstacle]);
        assert!(result.1 > 1.0);
        assert!(result.0 < 2.0);
        assert!((result.0 - obstacle.x).hypot(result.1 - obstacle.y) >= 0.6);
        assert!(result.0.hypot(result.1) <= 2.0_f64.hypot(1.0) + EPSILON);
    }

    #[test]
    fn initial_overlap_allows_escape_but_never_pushes_further_in() {
        let obstacle = body(0.2, 0.0);
        assert_eq!(step((0.0, 0.0), (-0.5, 0.0), &[obstacle]), (-0.5, 0.0));
        assert_eq!(step((0.0, 0.0), (0.1, 0.0), &[obstacle]), (0.0, 0.0));
        assert_eq!(step((0.0, 0.0), (0.0, 0.4), &[obstacle]), (0.0, 0.4));
        assert_eq!(step((0.0, 0.0), (1.0, 0.0), &[body(0.0, 0.0)]), (1.0, 0.0));
    }

    #[test]
    fn multiple_contacts_and_static_guard_cannot_force_an_actor_through() {
        let obstacles = [body(0.8, 0.25), body(0.8, -0.35)];
        let result = step((0.0, 0.0), (3.0, 0.0), &obstacles);
        for obstacle in obstacles {
            assert!((result.0 - obstacle.x).hypot(result.1 - obstacle.y) >= 0.6 - EPSILON);
        }
        assert!(result.0 < 0.5);
        assert_eq!(
            resolve_actor_movement((0.0, 0.0), (1.0, 1.0), 0.3, &[], |x, _| x < 0.5),
            (0.0, 0.0)
        );
    }

    #[test]
    fn index_filters_nearby_bodies_and_updates_sequential_moves() {
        let mut index = ActorBodyIndex::new(vec![body(0.0, 0.0), body(1.0, 0.0), body(50.0, 0.0)]);
        let nearby = index.nearby((0.0, 0.0), (2.0, 0.0), 0.3, Some(0));
        assert_eq!(nearby.len(), 1);
        assert_eq!(nearby[0].x, 1.0);
        index.update(1, body(20.0, 0.0));
        assert!(index
            .nearby((0.0, 0.0), (2.0, 0.0), 0.3, Some(0))
            .is_empty());
        assert_eq!(index.nearby((0.0, 0.0), (1e10, 1e10), 0.3, None).len(), 3);
        index.rebuild(vec![body(2.0, 0.0)]);
        assert_eq!(index.nearby((0.0, 0.0), (2.0, 0.0), 0.3, None).len(), 1);
    }

    #[test]
    fn indexed_queries_preserve_secondary_sliding_contacts() {
        let obstacles: Vec<ActorBody> = (0..80)
            .map(|index| {
                let index = f64::from(index);
                body((index * 2.17).sin() * 5.0, (index * 1.73).cos() * 5.0)
            })
            .collect();
        let index = ActorBodyIndex::new(obstacles.clone());
        for sample in 0..100 {
            let sample = f64::from(sample);
            let from = (sample.sin() * 2.0, (sample * 0.7).cos() * 2.0);
            let to = (
                from.0 + (sample * 1.1).cos() * 3.0,
                from.1 + (sample * 1.1).sin() * 3.0,
            );
            let complete = step(from, to, &obstacles);
            let indexed = step(from, to, &index.nearby(from, to, PLAYER_BODY_RADIUS, None));
            assert!((complete.0 - indexed.0).hypot(complete.1 - indexed.1) < 1e-9);
        }
    }
}
