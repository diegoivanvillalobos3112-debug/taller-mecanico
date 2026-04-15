# app/services/vehiculo_service.py
from sqlalchemy.orm import Session
from app.repositories import vehiculo_repo
from app.schemas.vehiculo import VehiculoCreate, VehiculoUpdate
from fastapi import HTTPException

def listar(db: Session):
    return vehiculo_repo.get_all(db)

def obtener(db: Session, vid: int):
    obj = vehiculo_repo.get_by_id(db, vid)
    if not obj:
        raise HTTPException(status_code=404, detail="Vehículo no encontrado")
    return obj

def crear(db: Session, data: VehiculoCreate):
    return vehiculo_repo.create(db, data)

def actualizar(db: Session, vid: int, data: VehiculoUpdate):
    return vehiculo_repo.update(db, vid, data)

def eliminar(db: Session, vid: int):
    return vehiculo_repo.delete(db, vid)
