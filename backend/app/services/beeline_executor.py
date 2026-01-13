import docker
from app.config import settings

client = docker.from_env()

def run_beeline(algorithm_image, dataset_path, output_path):
    container = client.containers.run(
        image=algorithm_image,
        volumes={
            dataset_path: {"bind": "/input/data.csv", "mode": "ro"},
            output_path: {"bind": "/output", "mode": "rw"}
        },
        command="run_beeline --input /input/data.csv --output /output",
        detach=True
    )
    container.wait()
    logs = container.logs().decode()
    container.remove()
    return logs
