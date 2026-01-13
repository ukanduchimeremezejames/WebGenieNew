from sqlalchemy import Column, Integer, String
from app.database import Base

class Algorithm(Base):
    __tablename__ = "algorithms"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String)
    docker_image = Column(String)
    description = Column(String)
