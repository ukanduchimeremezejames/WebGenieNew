import os
from dotenv import load_dotenv

load_dotenv()

class Settings:
    PROJECT_NAME = "WebGenie GRN Benchmarking Backend"
    DATABASE_URL = os.getenv(
        "DATABASE_URL",
        "postgresql://postgres:postgres@db:5432/grnbench"
    )
    DATASET_STORAGE = os.getenv("DATASET_STORAGE", "/data/datasets")
    BEELINE_IMAGE = "grnbeeline/beeline-core:latest"

settings = Settings()
