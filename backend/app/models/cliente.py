# app/models/cliente.py  (versión final con relaciones)
from sqlalchemy import Column, Integer, String
from sqlalchemy.orm import relationship
from app.database import Base

class Cliente(Base):
    __tablename__ = "clientes"

    id       = Column(Integer, primary_key=True, index=True)
    nombre   = Column(String(100), nullable=False)
    telefono = Column(String(20))
    email    = Column(String(100), unique=True, index=True)

    vehiculos = relationship("Vehiculo", back_populates="cliente")
