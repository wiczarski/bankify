from __future__ import annotations

from pydantic import BaseModel
import os


class Settings(BaseModel):
    mongo_uri: str
    mongo_db: str = "bankify-db-1-0-0"
    jwt_secret: str
    cors_origin: str = "http://localhost:3000"
    client_build_path: str = "../client/build"


def get_settings() -> Settings:
    mongo_uri = os.getenv("BANKIFY_MONGO_URI", "")
    jwt_secret = os.getenv("JWT_SECRET", "")
    if not mongo_uri:
        raise RuntimeError("Missing BANKIFY_MONGO_URI env var")
    if not jwt_secret:
        raise RuntimeError("Missing JWT_SECRET env var")

    return Settings(
        mongo_uri=mongo_uri,
        mongo_db=os.getenv("MONGO_DB", "bankify-db-1-0-0"),
        jwt_secret=jwt_secret,
        cors_origin=os.getenv("CORS_ORIGIN", "http://localhost:3000"),
        client_build_path=os.getenv("CLIENT_BUILD_PATH", "../client/build"),
    )