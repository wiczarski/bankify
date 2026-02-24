from __future__ import annotations
from typing import Any
from fastapi import FastAPI
from app.core.config import get_settings
from motor.motor_asyncio import AsyncIOMotorClient


async def open_mongo_connection(app: FastAPI) -> None:
    settings = get_settings()
    client = AsyncIOMotorClient(settings.mongo_uri)
    app.state.mongo_client = client
    app.state.mongo_db = client[settings.mongo_db]


async def close_mongo_connection(app: FastAPI) -> None:
    client: Any = getattr(app.state, "mongo_client", None)
    if client is not None:
        client.close()