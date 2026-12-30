from functools import lru_cache

from pydantic import Field, SecretStr
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    """Application settings loaded from environment variables."""

    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8", extra="ignore")

    app_env: str = Field(default="development")
    api_host: str = Field(default="127.0.0.1")
    api_port: int = Field(default=8000)
    cors_allowed_origins: str = Field(default="http://localhost:3000")

    database_url: str = Field(default="sqlite+aiosqlite:///./cyfra_local.db")

    clickup_token: SecretStr | None = None
    clickup_sales_list: str = ""
    clickup_academy_list: str = ""
    clickup_product_list: str = ""

    mail_mode: str = Field(default="sandbox")  # sandbox | smtp | disabled
    mail_sandbox_dir: str = Field(default=".sandbox-mail")
    smtp_host: str = Field(default="localhost")
    smtp_port: int = Field(default=1025)
    mail_from_address: str = Field(default="no-reply@example.invalid")

    oidc_issuer: str = Field(default="")
    oidc_audience: str = Field(default="")
    oidc_jwks_url: str = Field(default="")
    require_mfa: bool = Field(default=True)
    dev_admin_bypass_token: str = Field(default="")

    rate_limit_window_seconds: int = Field(default=60)
    rate_limit_max_requests: int = Field(default=10)

    @property
    def cors_origins_list(self) -> list[str]:
        return [o.strip() for o in self.cors_allowed_origins.split(",") if o.strip()]


@lru_cache
def get_settings() -> Settings:
    return Settings()
