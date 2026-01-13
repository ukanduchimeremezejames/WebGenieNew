from fastapi import FastAPI
from app.routers import datasets, algorithms, runs
from app.database import Base, engine

Base.metadata.create_all(bind=engine)

app = FastAPI(title="GRN Benchmarking Backend")
app.include_router(datasets.router)
app.include_router(algorithms.router)
app.include_router(runs.router)
