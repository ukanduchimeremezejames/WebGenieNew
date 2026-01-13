from sqlalchemy import Column, Integer, String, ForeignKey
from sqlalchemy.orm import relationship
from app.database import Base

class Run(Base):
    __tablename__ = "runs"

    id = Column(Integer, primary_key=True)
    dataset_id = Column(Integer, ForeignKey("datasets.id"))
    algorithm_id = Column(Integer, ForeignKey("algorithms.id"))
    status = Column(String)
    result_path = Column(String)

    dataset = relationship("Dataset")
    algorithm = relationship("Algorithm")
