# app/routers/clientes.py
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database import get_db
from app.schemas.cliente import ClienteCreate, ClienteUpdate, ClienteOut
from app.services import cliente_service
from typing import List

router = APIRouter(prefix="/clientes", tags=["Clientes"])

@router.get("/", response_model=List[ClienteOut])
def listar(db: Session = Depends(get_db)):
    return cliente_service.listar(db)

@router.get("/{id}", response_model=ClienteOut)
def obtener(id: int, db: Session = Depends(get_db)):
    return cliente_service.obtener(db, id)

@router.post("/", response_model=ClienteOut, status_code=201)
def crear(data: ClienteCreate, db: Session = Depends(get_db)):
    return cliente_service.crear(db, data)

@router.put("/{id}", response_model=ClienteOut)
def actualizar(id: int, data: ClienteUpdate, db: Session = Depends(get_db)):
    return cliente_service.actualizar(db, id, data)

@router.delete("/{id}")
def eliminar(id: int, db: Session = Depends(get_db)):
    cliente_service.eliminar(db, id)
    return {"mensaje": "Cliente eliminado"}
