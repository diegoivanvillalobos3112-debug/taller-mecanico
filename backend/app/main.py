# app/main.py
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.database import Base, engine
from app.routers import clientes, vehiculos, servicios

# Importar modelos para que SQLAlchemy los registre
from app.models import cliente, vehiculo, servicio

# Crear tablas en BD
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="🔧 Taller Mecánico API",
    description="Sistema de gestión de servicios mecánicos",
    version="1.0.0"
)

# CORS para permitir al frontend conectarse
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(clientes.router)
app.include_router(vehiculos.router)
app.include_router(servicios.router)

@app.get("/")
def root():
    return {"mensaje": "API Taller Mecánico activa ✅"}
