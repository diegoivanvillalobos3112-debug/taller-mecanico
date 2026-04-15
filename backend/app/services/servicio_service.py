# app/services/servicio_service.py
from sqlalchemy.orm import Session
from app.repositories import servicio_repo
from app.schemas.servicio import ServicioCreate, ServicioUpdate
from fastapi import HTTPException

def listar(db: Session):
    return servicio_repo.get_all(db)

def obtener(db: Session, sid: int):
    obj = servicio_repo.get_by_id(db, sid)
    if not obj:
        raise HTTPException(status_code=404, detail="Servicio no encontrado")
    return obj

def crear(db: Session, data: ServicioCreate):
    return servicio_repo.create(db, data)

def actualizar(db: Session, sid: int, data: ServicioUpdate):
    return servicio_repo.update(db, sid, data)

def eliminar(db: Session, sid: int):
    return servicio_repo.delete(db, sid)
