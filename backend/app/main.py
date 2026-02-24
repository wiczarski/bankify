from __future__ import annotations

import os
from fastapi.staticfiles import StaticFiles
from fastapi import FastAPI
from app.db import open_mongo_connection, close_mongo_connection
from starlette.middleware.cors import CORSMiddleware
from app.core.config import get_settings
from app.routers.user import router as user_router 
from app.routers.error import router as error_router
from app.routers.test import router as test_router


def create_app() -> FastAPI:
    settings = get_settings()
    app = FastAPI(title="Bankify API", version="2.0.0")


    app.add_middleware(
        CORSMiddleware,
        allow_origins = [settings.cors_origin],
        allow_credentials = True,
        allow_methods = ["GET", "POST", "PATCH", "PUT", "DELETE", "OPTIONS"],
        allow_headers = ["Content-Type", "Authorization"],
        max_age = 3600,
    )

    app.include_router(user_router, prefix="/api")
    app.include_router(test_router, prefix="/api")
    app.include_router(error_router, prefix="/api") 

    @app.on_event("startup")
    async def _startup() -> None:
        await open_mongo_connection(app)
    @app.on_event("shutdown")
    async def _shutdown() -> None:
        await close_mongo_connection(app)

    # client
    if os.path.isdir(settings.client_build_path):
        app.mount("/", StaticFiles(directory=settings.client_build_path, html=True), name="static")

    return app



app = create_app()