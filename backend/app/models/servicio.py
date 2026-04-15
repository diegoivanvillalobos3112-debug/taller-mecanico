# app/models/servicio.py
from sqlalchemy import Column, Integer, String, Float, Date, ForeignKey
from sqlalchemy.orm import relationship
from app.database import Base
import datetime

class Servicio(Base):
    __tablename__ = "servicios"

    id           = Column(Integer, primary_key=True, index=True)
    descripcion  = Column(String(200), nullable=False)
    costo        = Column(Float, default=0.0)
    fecha        = Column(Date, default=datetime.date.today)
    vehiculo_id  = Column(Integer, ForeignKey("vehiculos.id"))

    vehiculo = relationship("Vehiculo", back_populates="servicios")
