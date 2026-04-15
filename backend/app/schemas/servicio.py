# app/schemas/servicio.py
from pydantic import BaseModel
from typing import Optional
import datetime

class ServicioBase(BaseModel):
    descripcion: str
    costo:       Optional[float] = 0.0
    fecha:       Optional[datetime.date] = None
    vehiculo_id: int

class ServicioCreate(ServicioBase):
    pass

class ServicioUpdate(ServicioBase):
    pass

class ServicioOut(ServicioBase):
    id: int
    class Config:
        from_attributes = True
