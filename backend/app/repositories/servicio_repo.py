# app/repositories/servicio_repo.py
from sqlalchemy.orm import Session
from app.models.servicio import Servicio
from app.schemas.servicio import ServicioCreate, ServicioUpdate

def get_all(db: Session):
    return db.query(Servicio).all()

def get_by_id(db: Session, sid: int):
    return db.query(Servicio).filter(Servicio.id == sid).first()

def create(db: Session, data: ServicioCreate):
    obj = Servicio(**data.model_dump())
    db.add(obj)
    db.commit()
    db.refresh(obj)
    return obj

def update(db: Session, sid: int, data: ServicioUpdate):
    obj = get_by_id(db, sid)
    if obj:
        for k, v in data.model_dump().items():
            setattr(obj, k, v)
        db.commit()
        db.refresh(obj)
    return obj

def delete(db: Session, sid: int):
    obj = get_by_id(db, sid)
    if obj:
        db.delete(obj)
        db.commit()
    return obj
