use argon2::{
    password_hash::{rand_core::OsRng, PasswordHash, PasswordHasher, PasswordVerifier, SaltString},
    Argon2,
};

pub fn valid_password(password: &str) -> bool {
    (6..=256).contains(&password.len())
}

pub async fn hash_password(password: &str) -> anyhow::Result<String> {
    let password = password.to_owned();
    tokio::task::spawn_blocking(move || {
        Argon2::default()
            .hash_password(password.as_bytes(), &SaltString::generate(&mut OsRng))
            .map(|hash| hash.to_string())
            .map_err(|error| anyhow::anyhow!("Password hashing failed: {error}"))
    })
    .await?
}

pub async fn verify_password(password: &str, stored: &str) -> bool {
    if password.len() > 256 || stored.is_empty() {
        return false;
    }
    let password = password.to_owned();
    let stored = stored.to_owned();
    tokio::task::spawn_blocking(move || {
        if stored.starts_with('$') {
            return stored.starts_with("$argon2id$")
                && PasswordHash::new(&stored)
                    .map(|hash| {
                        Argon2::default()
                            .verify_password(password.as_bytes(), &hash)
                            .is_ok()
                    })
                    .unwrap_or(false);
        }
        // Legacy plaintext is accepted solely to migrate it after a successful login.
        password == stored
    })
    .await
    .unwrap_or(false)
}

#[cfg(test)]
mod tests {
    use super::*;

    #[tokio::test]
    async fn salted_passwords_and_legacy_migration() {
        let a = hash_password("valid-password").await.unwrap();
        let b = hash_password("valid-password").await.unwrap();
        assert_ne!(a, b);
        assert!(verify_password("valid-password", &a).await);
        assert!(!verify_password("wrong-password", &a).await);
        assert!(verify_password("legacy", "legacy").await);
        assert!(!verify_password("wrong", "legacy").await);
    }
}
