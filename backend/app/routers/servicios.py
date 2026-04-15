# app/routers/servicios.py
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database import get_db
from app.schemas.servicio import ServicioCreate, ServicioUpdate, ServicioOut
from app.services import servicio_service
from typing import List

router = APIRouter(prefix="/servicios", tags=["Servicios"])

@router.get("/", response_model=List[ServicioOut])
def listar(db: Session = Depends(get_db)):
    return servicio_service.listar(db)

@router.get("/{id}", response_model=ServicioOut)
def obtener(id: int, db: Session = Depends(get_db)):
    return servicio_service.obtener(db, id)

@router.post("/", response_model=ServicioOut, status_code=201)
def crear(data: ServicioCreate, db: Session = Depends(get_db)):
    return servicio_service.crear(db, data)

@router.put("/{id}", response_model=ServicioOut)
def actualizar(id: int, data: ServicioUpdate, db: Session = Depends(get_db)):
    return servicio_service.actualizar(db, id, data)

@router.delete("/{id}")
def eliminar(id: int, db: Session = Depends(get_db)):
    servicio_service.eliminar(db, id)
    return {"mensaje": "Servicio eliminado"}
