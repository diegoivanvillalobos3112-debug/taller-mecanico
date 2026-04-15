# app/services/cliente_service.py
from sqlalchemy.orm import Session
from app.repositories import cliente_repo
from app.schemas.cliente import ClienteCreate, ClienteUpdate
from fastapi import HTTPException

def listar(db: Session):
    return cliente_repo.get_all(db)

def obtener(db: Session, cliente_id: int):
    obj = cliente_repo.get_by_id(db, cliente_id)
    if not obj:
        raise HTTPException(status_code=404, detail="Cliente no encontrado")
    return obj

def crear(db: Session, data: ClienteCreate):
    return cliente_repo.create(db, data)

def actualizar(db: Session, cliente_id: int, data: ClienteUpdate):
    return cliente_repo.update(db, cliente_id, data)

def eliminar(db: Session, cliente_id: int):
    return cliente_repo.delete(db, cliente_id)
