from __future__ import annotations
from fastapi import APIRouter
from app.utils.text import TEXT

router = APIRouter(tags=["tests"])

@router.get("/test")
async def connection_test() -> dict[str, str]:
    return {"message": TEXT["CONNECTION_SUCCESFUL"]}