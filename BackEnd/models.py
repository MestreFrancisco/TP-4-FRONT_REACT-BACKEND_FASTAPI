from sqlalchemy.orm import Mapped, mapped_column
from sqlalchemy import String, Integer, Boolean
from database import Base

class Participante(Base):
    __tablename__ = "participantes"

    id: Mapped[int] = mapped_column(primary_key=True)

    nombre: Mapped[str] = mapped_column(String(50))
    email: Mapped[str] = mapped_column(String(100))
    edad: Mapped[int] = mapped_column(Integer)
    pais: Mapped[str] = mapped_column(String(50))
    modalidad: Mapped[str] = mapped_column(String(20))
    tecnologias: Mapped[str] = mapped_column(String(200)) #TECNOLOGIAS → CREAR UNA FUNCION SPLIT.
    nivel: Mapped[str] = mapped_column(String(20))
    aceptaTerminos: Mapped[bool] = mapped_column(Boolean)