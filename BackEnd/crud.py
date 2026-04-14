import models, schemas
from sqlalchemy.orm import Session

#SEPARAR LA LISTA DE TECNOLOGIAS !
def parse_tecnologias(tecnologias_str: str):
    return tecnologias_str.split(",") if tecnologias_str else []

def get_participantes(db: Session):
    participantes = db.query(models.Participante).all()

    resultado = []

    for p in participantes:
        resultado.append({
            "id": p.id,
            "nombre": p.nombre,
            "email": p.email,
            "edad": p.edad,
            "pais": p.pais,
            "modalidad": p.modalidad,
            "tecnologias": parse_tecnologias(p.tecnologias),
            "nivel": p.nivel,
            "aceptaTerminos": p.aceptaTerminos
        })

    return resultado

def create_participante(db: Session, p: schemas.ParticipanteCreate):
    db_participante = models.Participante(
        nombre=p.nombre,
        email=p.email,
        edad=p.edad,
        pais=p.pais,
        modalidad=p.modalidad,
        tecnologias=",".join(p.tecnologias),
        nivel=p.nivel,
        aceptaTerminos=p.aceptaTerminos
    )

    db.add(db_participante)
    db.commit()
    db.refresh(db_participante)

    # 👇 CONVERTIR antes de devolver
    return {
        "id": db_participante.id,
        "nombre": db_participante.nombre,
        "email": db_participante.email,
        "edad": db_participante.edad,
        "pais": db_participante.pais,
        "modalidad": db_participante.modalidad,
        "tecnologias": db_participante.tecnologias.split(","),  # 🔥
        "nivel": db_participante.nivel,
        "aceptaTerminos": db_participante.aceptaTerminos
    }

def delete_participante(db: Session, id: int):
    p = db.query(models.Participante).filter(models.Participante.id == id).first()

    if p:
        db.delete(p)
        db.commit()

    return {"ok": True}