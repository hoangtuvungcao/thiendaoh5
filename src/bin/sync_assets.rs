use anyhow::Result;
use serde_json::Value;
use std::collections::HashSet;
use std::path::PathBuf;
use std::sync::atomic::{AtomicUsize, Ordering};
use std::sync::Arc;
use tokio::sync::Semaphore;

fn priority_for_path(p: &str) -> u8 {
    if p.starts_with("icons/")
        || p.ends_with(".woff2")
        || p.ends_with(".woff")
        || p.ends_with(".css")
        || p.ends_with(".js")
        || p == "assets/art/logo.webp"
    {
        0
    } else if p.starts_with("assets/art/")
        || p.starts_with("assets/sect/")
        || p.starts_with("assets/create/")
        || p.starts_with("assets/ui/")
        || p.starts_with("assets/origin/")
        || p.starts_with("assets/realm/")
        || p.starts_with("assets/quality/")
        || p.starts_with("assets/rank/")
        || p.starts_with("assets/title/")
        || p.starts_with("assets/guild/")
    {
        1
    } else if p.starts_with("assets/icon/")
        || p.starts_with("assets/npc/")
        || p.starts_with("assets/mob/")
        || p.starts_with("assets/ground/")
        || p.starts_with("assets/prop/")
        || p.starts_with("assets/map/")
        || p.starts_with("assets/area/")
        || p.starts_with("assets/vfx/")
        || p.starts_with("assets/avatar/")
        || p.starts_with("assets/frame/")
        || p.starts_with("assets/bg/")
        || p.starts_with("assets/back/")
        || p.starts_with("assets/ride/")
        || p.starts_with("assets/pet/")
        || p.starts_with("assets/spirit/")
        || p.starts_with("assets/puppet/")
        || p.starts_with("assets/cutin/")
        || p.starts_with("assets/phap/")
        || p.starts_with("assets/ml/")
    {
        2
    } else if p.starts_with("assets/sfx/") || p.starts_with("assets/music/") {
        3
    } else {
        4
    }
}

#[tokio::main]
async fn main() -> Result<()> {
    let base_dir = std::env::var_os("GAME_BASE_DIR")
        .map(PathBuf::from)
        .unwrap_or_else(|| PathBuf::from(env!("CARGO_MANIFEST_DIR")));
    let web_dir = base_dir.join("web");

    let mut targets: HashSet<String> = HashSet::new();

    // 1. Core icons & logo
    for icon in [
        "icons/favicon-32.png",
        "icons/apple-touch-icon.png",
        "icons/icon-192.png",
        "icons/icon-512.png",
        "icons/maskable-512.png",
        "assets/art/logo.webp",
        "assets/art/login.webp",
        "assets/art/login-m.webp",
    ] {
        targets.insert(icon.to_string());
    }

    // 2. All fonts from main-CYXyMgqY.css
    for font in [
        "assets/m-plus-rounded-1c-vietnamese-400-normal-DKrW71hf.woff2",
        "assets/m-plus-rounded-1c-vietnamese-400-normal-AZxqPBR9.woff",
        "assets/m-plus-rounded-1c-vietnamese-500-normal-3CsmIWCd.woff2",
        "assets/m-plus-rounded-1c-vietnamese-500-normal-Bkngue4c.woff",
        "assets/m-plus-rounded-1c-vietnamese-700-normal-B9bsCmPE.woff2",
        "assets/m-plus-rounded-1c-vietnamese-700-normal-CGdBN_Pf.woff",
        "assets/m-plus-rounded-1c-vietnamese-800-normal-BaABUDfh.woff2",
        "assets/m-plus-rounded-1c-vietnamese-800-normal-DFcPF82k.woff",
        "assets/m-plus-rounded-1c-vietnamese-900-normal-BI-Vum52.woff2",
        "assets/m-plus-rounded-1c-vietnamese-900-normal-QLMPsjfs.woff",
        "assets/m-plus-rounded-1c-latin-400-normal-GF9lDfTs.woff2",
        "assets/m-plus-rounded-1c-latin-400-normal-cOmgXqvf.woff",
        "assets/m-plus-rounded-1c-latin-500-normal-D4L1U0OF.woff2",
        "assets/m-plus-rounded-1c-latin-500-normal-udtNJXmd.woff",
        "assets/m-plus-rounded-1c-latin-700-normal-BYs1YzuX.woff2",
        "assets/m-plus-rounded-1c-latin-700-normal-DpYetMpZ.woff",
        "assets/m-plus-rounded-1c-latin-800-normal-941enk6N.woff2",
        "assets/m-plus-rounded-1c-latin-800-normal-B5F1WBCU.woff",
        "assets/m-plus-rounded-1c-latin-900-normal-C3bL2EA2.woff2",
        "assets/m-plus-rounded-1c-latin-900-normal-C8F8OWie.woff",
    ] {
        targets.insert(font.to_string());
    }

    // 3. All SFX mp3 files
    for sfx in [
        "click",
        "open",
        "close",
        "error",
        "lvl",
        "claim",
        "buy",
        "equip",
        "potion",
        "whoosh",
        "hatch",
        "forge-fail",
        "war-horn",
        "war-slay",
        "gv-plant",
        "gv-harvest",
        "gv-care",
        "gv-steal",
        "gv-repel",
        "gv-eat",
        "gv-up",
        "gv-lo",
        "gv-seal",
        "gv-fish",
        "gv-camly",
        "gv-wood",
        "gv-craft",
        "dv-break",
        "yv-open",
        "yv-break",
        "tk-pillar",
        "quest",
    ] {
        targets.insert(format!("assets/sfx/{}.mp3", sfx));
    }

    // 4. The asset manifest uses the same authoritative SQL catalog as the server.
    let database_url = std::env::var("DATABASE_URL")?;
    let pool = sqlx::postgres::PgPoolOptions::new()
        .max_connections(2)
        .connect(&database_url)
        .await?;
    let sqlx::types::Json(manifest_raw): sqlx::types::Json<Value> = sqlx::query_scalar(
        "SELECT payload FROM h5.editable_catalogs WHERE catalog_name = 'tkl_complete_asset_manifest'"
    ).fetch_one(&pool).await?;

    if let Some(obj) = manifest_raw.get("resolvedArt").and_then(|v| v.as_object()) {
        for (key, url_val) in obj {
            if let Some(url_str) = url_val.as_str() {
                let clean = url_str
                    .split('?')
                    .next()
                    .unwrap_or(url_str)
                    .trim_start_matches('/');
                if key.starts_with("music/") {
                    targets.insert(format!("assets/{}.mp3", key));
                } else if !clean.is_empty() {
                    // Skip thousands of rare cosmetic outfit permutation sheets (-fit-) on first pass, keep all base sect/realm character sheets + all UI/icons/maps/monsters/NPCs/VFX/art
                    let is_cosmetic_variant = (clean.starts_with("assets/act/")
                        || clean.starts_with("assets/anim/")
                        || clean.starts_with("assets/atk/")
                        || clean.starts_with("assets/atkv/")
                        || clean.starts_with("assets/char/")
                        || clean.starts_with("assets/idle/")
                        || clean.starts_with("assets/walk/"))
                        && clean.contains("-fit-");
                    if !is_cosmetic_variant {
                        targets.insert(clean.to_string());
                    }
                }
            }
        }
    }

    let mut missing: Vec<String> = targets
        .into_iter()
        .filter(|rel| !web_dir.join(rel).is_file())
        .collect();

    missing.sort_by_key(|p| (priority_for_path(p), p.clone()));
    let total = missing.len();
    println!("Found {} missing asset files to sync to web/...", total);

    let client = reqwest::Client::builder()
        .user_agent("Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/157.0.0.0 Safari/537.36")
        .timeout(std::time::Duration::from_secs(20))
        .build()?;

    let sem = Arc::new(Semaphore::new(40));
    let done_count = Arc::new(AtomicUsize::new(0));
    let ok_count = Arc::new(AtomicUsize::new(0));

    let mut handles = Vec::with_capacity(total);
    for rel_path in missing {
        let sem_clone = sem.clone();
        let client_clone = client.clone();
        let web_dir_clone = web_dir.clone();
        let done_clone = done_count.clone();
        let ok_clone = ok_count.clone();

        handles.push(tokio::spawn(async move {
            let _permit = sem_clone.acquire().await.unwrap();
            let dest = web_dir_clone.join(&rel_path);
            if !dest.is_file() {
                let url = format!("https://thiendaoh5.fun/{}", rel_path);
                if let Ok(resp) = client_clone.get(&url).send().await {
                    if resp.status().is_success() {
                        if let Ok(bytes) = resp.bytes().await {
                            if let Some(parent) = dest.parent() {
                                let _ = tokio::fs::create_dir_all(parent).await;
                            }
                            if tokio::fs::write(&dest, &bytes).await.is_ok() {
                                ok_clone.fetch_add(1, Ordering::Relaxed);
                            }
                        }
                    }
                }
            } else {
                ok_clone.fetch_add(1, Ordering::Relaxed);
            }
            let d = done_clone.fetch_add(1, Ordering::Relaxed) + 1;
            if d % 250 == 0 || d == total {
                println!(
                    "Progress: {}/{} ({} downloaded)",
                    d,
                    total,
                    ok_clone.load(Ordering::Relaxed)
                );
            }
        }));
    }

    for h in handles {
        let _ = h.await;
    }

    println!(
        "Completed asset sync! Downloaded {} / {} files to {}",
        ok_count.load(Ordering::Relaxed),
        total,
        web_dir.display()
    );
    Ok(())
}
