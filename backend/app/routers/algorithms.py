from fastapi import APIRouter
from app.models.algorithm import Algorithm
from app.database import SessionLocal

router = APIRouter(prefix="/algorithms", tags=["Algorithms"])

@router.get("/")
def list_algorithms():
    db = SessionLocal()
    items = db.query(Algorithm).all()
    return items
