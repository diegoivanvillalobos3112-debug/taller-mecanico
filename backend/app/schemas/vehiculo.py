# app/schemas/vehiculo.py
from pydantic import BaseModel
from typing import Optional

class VehiculoBase(BaseModel):
    placa:      str
    marca:      Optional[str] = None
    modelo:     Optional[str] = None
    anio:       Optional[int] = None
    cliente_id: int

class VehiculoCreate(VehiculoBase):
    pass

class VehiculoUpdate(VehiculoBase):
    pass

class VehiculoOut(VehiculoBase):
    id: int
    class Config:
        from_attributes = True
