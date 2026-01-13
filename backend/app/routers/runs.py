from fastapi import APIRouter
from sqlalchemy.orm import Session
from fastapi import Depends
from app.database import SessionLocal
from app.models.run import Run
from app.models.dataset import Dataset
from app.models.algorithm import Algorithm
from app.services.beeline_executor import run_beeline
import os

router = APIRouter(prefix="/runs", tags=["Runs"])

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@router.post("/")
def start_run(dataset_id: int, algorithm_id: int, db: Session = Depends(get_db)):
    dataset = db.query(Dataset).filter(Dataset.id == dataset_id).first()
    algorithm = db.query(Algorithm).filter(Algorithm.id == algorithm_id).first()

    output_dir = f"/data/runs/{dataset_id}_{algorithm_id}"
    os.makedirs(output_dir, exist_ok=True)

    logs = run_beeline(algorithm.docker_image, dataset.file_path, output_dir)

    run = Run(dataset_id=dataset_id, algorithm_id=algorithm_id, status="completed", result_path=output_dir)
    db.add(run)
    db.commit()

    return {"run_id": run.id, "logs": logs}
