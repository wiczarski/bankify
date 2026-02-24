from __future__ import annotations
from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter(tags=["errors"])

class ClientErrorIn(BaseModel):
    err: str

@router.post("/error")
async def log_client_error(payload: ClientErrorIn) -> dict[str, str]:
    print(f"CUSTOM REACT APP ERROR: {payload.err}")
    return {"status": "ok"}