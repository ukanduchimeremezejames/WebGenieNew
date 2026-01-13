from fastapi import APIRouter, UploadFile, Depends
from sqlalchemy.orm import Session
from app.database import SessionLocal
from app.models.dataset import Dataset
from app.config import settings
import shutil
import os

router = APIRouter(prefix="/datasets", tags=["Datasets"])

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@router.post("/")
def upload_dataset(name: str, description: str, file: UploadFile, db: Session = Depends(get_db)):
    os.makedirs(settings.DATASET_STORAGE, exist_ok=True)
    file_path = f"{settings.DATASET_STORAGE}/{file.filename}"

    with open(file_path, "wb") as out:
        shutil.copyfileobj(file.file, out)

    dataset = Dataset(name=name, description=description, file_path=file_path)
    db.add(dataset)
    db.commit()
    db.refresh(dataset)

    return {"message": "Dataset uploaded", "id": dataset.id}
