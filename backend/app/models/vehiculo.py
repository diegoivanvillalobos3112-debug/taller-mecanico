# app/models/vehiculo.py
from sqlalchemy import Column, Integer, String, ForeignKey
from sqlalchemy.orm import relationship
from app.database import Base

class Vehiculo(Base):
    __tablename__ = "vehiculos"

    id         = Column(Integer, primary_key=True, index=True)
    placa      = Column(String(20), unique=True, nullable=False)
    marca      = Column(String(50))
    modelo     = Column(String(50))
    anio       = Column(Integer)
    cliente_id = Column(Integer, ForeignKey("clientes.id"))

    cliente  = relationship("Cliente", back_populates="vehiculos")
    servicios = relationship("Servicio", back_populates="vehiculo")
