from pydantic import BaseModel
from typing import List

class ParticipanteBase(BaseModel):
    nombre: str
    email: str
    edad: int
    pais: str
    modalidad: str
    tecnologias: List[str]
    nivel: str
    aceptaTerminos: bool

class ParticipanteCreate(ParticipanteBase):
    pass

class Participante(ParticipanteBase):
    id: int

    class Config:
        from_attributes = True  # 🔥 (antes orm_mode)