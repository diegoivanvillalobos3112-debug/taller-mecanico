# app/repositories/cliente_repo.py
from sqlalchemy.orm import Session
from app.models.cliente import Cliente
from app.schemas.cliente import ClienteCreate, ClienteUpdate

def get_all(db: Session):
    return db.query(Cliente).all()

def get_by_id(db: Session, cliente_id: int):
    return db.query(Cliente).filter(Cliente.id == cliente_id).first()

def create(db: Session, data: ClienteCreate):
    obj = Cliente(**data.model_dump())
    db.add(obj)
    db.commit()
    db.refresh(obj)
    return obj

def update(db: Session, cliente_id: int, data: ClienteUpdate):
    obj = get_by_id(db, cliente_id)
    if obj:
        for k, v in data.model_dump().items():
            setattr(obj, k, v)
        db.commit()
        db.refresh(obj)
    return obj

def delete(db: Session, cliente_id: int):
    obj = get_by_id(db, cliente_id)
    if obj:
        db.delete(obj)
        db.commit()
    return obj
