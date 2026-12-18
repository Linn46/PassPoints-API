from datetime import datetime
from typing import TYPE_CHECKING
from uuid import UUID, uuid4

from sqlalchemy import (
    Boolean,
    CheckConstraint,
    DateTime,
    ForeignKey,
    Integer,
    JSON,
    String,
    Text,
    func,
)
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.infrastructure.database.base import Base

if TYPE_CHECKING:
    from app.infrastructure.database.models.user import User


class GraphicalPassword(Base):
    __tablename__ = "graphical_passwords"
    __table_args__ = (
        CheckConstraint(
            "security_status IN ('pending', 'strong', 'weak')",
            name="ck_graphical_passwords_security_status",
        ),
    )

    id: Mapped[UUID] = mapped_column(primary_key=True, default=uuid4)
    user_id: Mapped[UUID] = mapped_column(
        ForeignKey("users.id", ondelete="CASCADE"), index=True
    )
    image_id: Mapped[str] = mapped_column(String(255))
    image_width: Mapped[int] = mapped_column(Integer, nullable=False, default=1920)
    image_height: Mapped[int] = mapped_column(Integer, nullable=False, default=1080)
    verifier: Mapped[str] = mapped_column(Text)
    encrypted_points: Mapped[str | None] = mapped_column(Text, nullable=True)
    tolerance_radius: Mapped[int] = mapped_column(Integer, nullable=False, default=10)
    security_status: Mapped[str] = mapped_column(
        String(16), nullable=False, default="pending", server_default="pending"
    )
    security_evaluated_at: Mapped[datetime | None] = mapped_column(
        DateTime(timezone=True), nullable=True
    )
    security_analysis: Mapped[dict | None] = mapped_column(JSON, nullable=True)
    tolerance_mode: Mapped[str] = mapped_column(
        String(16), nullable=False, default="adaptive", server_default="adaptive"
    )
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), server_default=func.now()
    )
    updated_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), server_default=func.now(), onupdate=func.now()
    )
    is_active: Mapped[bool] = mapped_column(Boolean, default=True)

    user: Mapped["User"] = relationship(back_populates="graphical_passwords")
