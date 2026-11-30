from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    database_url: str = "sqlite+aiosqlite:///./inquiries.db"
    cors_origins: list[str] = ["http://localhost:5173", "http://127.0.0.1:5173"]
    rate_limit_window: int = 60
    rate_limit_max: int = 5

    model_config = {"env_file": ".env", "extra": "ignore"}


settings = Settings()
