# app/routers/vehiculos.py
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database import get_db
from app.schemas.vehiculo import VehiculoCreate, VehiculoUpdate, VehiculoOut
from app.services import vehiculo_service
from typing import List

router = APIRouter(prefix="/vehiculos", tags=["Vehículos"])

@router.get("/", response_model=List[VehiculoOut])
def listar(db: Session = Depends(get_db)):
    return vehiculo_service.listar(db)

@router.get("/{id}", response_model=VehiculoOut)
def obtener(id: int, db: Session = Depends(get_db)):
    return vehiculo_service.obtener(db, id)

@router.post("/", response_model=VehiculoOut, status_code=201)
def crear(data: VehiculoCreate, db: Session = Depends(get_db)):
    return vehiculo_service.crear(db, data)

@router.put("/{id}", response_model=VehiculoOut)
def actualizar(id: int, data: VehiculoUpdate, db: Session = Depends(get_db)):
    return vehiculo_service.actualizar(db, id, data)

@router.delete("/{id}")
def eliminar(id: int, db: Session = Depends(get_db)):
    vehiculo_service.eliminar(db, id)
    return {"mensaje": "Vehículo eliminado"}
