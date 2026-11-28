use anyhow::{bail, Result};

/// Validate deployment configuration before opening a database or listener.
/// Exclusive PostgreSQL authority is enforced separately during startup.
pub fn validate(app_env: Option<&str>) -> Result<()> {
    match app_env.unwrap_or("development") {
        "development" | "test" => Ok(()),
        "staging" | "production" => validate_production_requirements(
            std::env::var("DATABASE_URL").ok().as_deref(),
            std::env::var("ADMIN_TOKEN").ok().as_deref(),
            std::env::var("PUBLIC_ORIGIN").ok().as_deref(),
            std::env::var("CORS_ALLOWED_ORIGINS").ok().as_deref(),
        ),
        other => {
            bail!("Unsupported APP_ENV={other:?}; use development, test, staging, or production")
        }
    }
}

fn validate_production_requirements(
    database_url: Option<&str>,
    admin_token: Option<&str>,
    public_origin: Option<&str>,
    cors_origins: Option<&str>,
) -> Result<()> {
    if !database_url.is_some_and(|value| {
        let value = value.trim();
        value.starts_with("postgres://") || value.starts_with("postgresql://")
    }) {
        bail!("Production requires DATABASE_URL pointing to PostgreSQL");
    }
    if !admin_token.is_some_and(|value| value.trim().len() >= 32) {
        bail!("Production requires ADMIN_TOKEN with at least 32 non-whitespace characters");
    }
    if !public_origin.is_some_and(valid_https_origin) {
        bail!("Production requires PUBLIC_ORIGIN to be an HTTPS origin");
    }
    let Some(origins) = cors_origins else {
        bail!("Production requires CORS_ALLOWED_ORIGINS with explicit HTTPS origins");
    };
    let origins: Vec<_> = origins
        .split(',')
        .map(str::trim)
        .filter(|s| !s.is_empty())
        .collect();
    if origins.is_empty() || origins.iter().any(|origin| !valid_https_origin(origin)) {
        bail!("CORS_ALLOWED_ORIGINS must be a comma-separated list of HTTPS origins");
    }
    if !origins
        .iter()
        .any(|origin| Some(*origin) == public_origin.map(str::trim))
    {
        bail!("PUBLIC_ORIGIN must also be present in CORS_ALLOWED_ORIGINS");
    }
    Ok(())
}

fn valid_https_origin(value: &str) -> bool {
    let value = value.trim();
    if value.chars().any(char::is_whitespace) || value.contains('\\') {
        return false;
    }
    let Ok(url) = reqwest::Url::parse(value) else {
        return false;
    };
    url.scheme() == "https"
        && url.host_str().is_some_and(|host| !host.contains('*'))
        && url.username().is_empty()
        && url.password().is_none()
        && url.query().is_none()
        && url.fragment().is_none()
        && url.path() == "/"
        && !value.ends_with('/')
}

#[cfg(test)]
mod tests {
    use super::{validate, validate_production_requirements};

    #[test]
    fn development_test_and_supported_environment_names_are_validated() {
        assert!(validate(None).is_ok());
        assert!(validate(Some("development")).is_ok());
        assert!(validate(Some("test")).is_ok());
        assert!(validate(Some("prod")).is_err());
    }

    #[test]
    fn production_requires_database_admin_and_explicit_https_origins() {
        assert!(validate_production_requirements(None, None, None, None).is_err());
        assert!(validate_production_requirements(
            Some("postgres://db/game"),
            Some("01234567890123456789012345678901"),
            Some("https://game.example"),
            Some("https://game.example,https://admin.example"),
        )
        .is_ok());
        assert!(validate_production_requirements(
            Some("postgres://db/game"),
            Some("01234567890123456789012345678901"),
            Some("http://game.example"),
            Some("*"),
        )
        .is_err());
        for origin in [
            "https://game example",
            "https://game.example:bad",
            "https://user@game.example",
            "https://game.example/path",
            "https://game.example/",
            "https://*.example",
            "https://game.example#x",
            "https://game.example?x",
            "https://game.example\\path",
        ] {
            assert!(!super::valid_https_origin(origin), "{origin}");
        }
        assert!(super::valid_https_origin("https://[::1]:8443"));
    }
}
