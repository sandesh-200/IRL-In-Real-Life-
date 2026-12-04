from pathlib import Path

from pydantic_settings import BaseSettings, SettingsConfigDict

BASE_DIR = Path(__file__).resolve().parents[2]


class Settings(BaseSettings):
    # Database
    MONGODB_URI: str
    DATABASE_NAME: str = "story_platform"

    # AI providers (optional for now)
    LLM_API_KEY: str | None = None
    IMAGE_API_KEY: str | None = None
    TTS_API_KEY: str | None = None

    CLERK_SECRET_KEY: str
    CLERK_JWT_KEY: str
    CLERK_AUTHORIZED_PARTIES: str = "http://localhost:5173"

    def clerk_authorized_parties(self) -> list[str]:
        return [
            origin.strip()
            for origin in self.CLERK_AUTHORIZED_PARTIES.split(",")
            if origin.strip()
        ]

    model_config = SettingsConfigDict(
        env_file=BASE_DIR / ".env", env_file_encoding="utf-8", extra="ignore"
    )


settings = Settings()  # type: ignore[call-arg]
