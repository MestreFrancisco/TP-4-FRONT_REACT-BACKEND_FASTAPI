from fastapi import FastAPI, Depends
from sqlalchemy.orm import Session
import models, schemas, crud
from database import SessionLocal, engine

models.Base.metadata.create_all(bind=engine)

app = FastAPI()


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@app.get("/")
def inicio():
    return {"MSG":"ve a → /participantes"}

@app.get("/participantes", response_model=list[schemas.Participante])
def obtener(db: Session = Depends(get_db)):
    return crud.get_participantes(db)


@app.post("/participantes", response_model=schemas.Participante)
def crear(p: schemas.ParticipanteCreate, db: Session = Depends(get_db)):
    return crud.create_participante(db, p)


@app.delete("/participantes/{id}")
def eliminar(id: int, db: Session = Depends(get_db)):
    return crud.delete_participante(db, id)