"""Persist credential evaluations, token versions, and login attempts.

Revision ID: 0009_security_login_history
Revises: 0008_adaptive_tolerance
"""

from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa
from sqlalchemy.dialects import postgresql


revision: str = "0009_security_login_history"
down_revision: Union[str, Sequence[str], None] = "0008_adaptive_tolerance"
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.add_column(
        "users",
        sa.Column("token_version", sa.Integer(), server_default="0", nullable=False),
    )
    op.add_column(
        "graphical_passwords",
        sa.Column(
            "image_width",
            sa.Integer(),
            server_default="1920",
            nullable=False,
        ),
    )
    op.add_column(
        "graphical_passwords",
        sa.Column(
            "image_height",
            sa.Integer(),
            server_default="1080",
            nullable=False,
        ),
    )
    op.add_column(
        "graphical_passwords",
        sa.Column(
            "security_status",
            sa.String(length=16),
            server_default="pending",
            nullable=False,
        ),
    )
    op.create_check_constraint(
        "ck_graphical_passwords_security_status",
        "graphical_passwords",
        "security_status IN ('pending', 'strong', 'weak')",
    )
    op.add_column(
        "graphical_passwords",
        sa.Column("security_evaluated_at", sa.DateTime(timezone=True), nullable=True),
    )
    op.add_column(
        "graphical_passwords",
        sa.Column("security_analysis", sa.JSON(), nullable=True),
    )
    op.add_column(
        "registration_drafts",
        sa.Column(
            "security_evaluation_requested",
            sa.Boolean(),
            server_default=sa.false(),
            nullable=False,
        ),
    )
    op.create_table(
        "login_attempts",
        sa.Column("id", postgresql.UUID(as_uuid=True), nullable=False),
        sa.Column("user_id", postgresql.UUID(as_uuid=True), nullable=True),
        sa.Column(
            "attempted_at",
            sa.DateTime(timezone=True),
            server_default=sa.text("now()"),
            nullable=False,
        ),
        sa.Column("successful", sa.Boolean(), nullable=False),
        sa.ForeignKeyConstraint(["user_id"], ["users.id"], ondelete="SET NULL"),
        sa.PrimaryKeyConstraint("id"),
    )
    op.create_index(
        "ix_login_attempts_user_time",
        "login_attempts",
        ["user_id", "attempted_at"],
    )


def downgrade() -> None:
    op.drop_index("ix_login_attempts_user_time", table_name="login_attempts")
    op.drop_table("login_attempts")
    op.drop_column("registration_drafts", "security_evaluation_requested")
    op.drop_constraint(
        "ck_graphical_passwords_security_status",
        "graphical_passwords",
        type_="check",
    )
    op.drop_column("graphical_passwords", "security_analysis")
    op.drop_column("graphical_passwords", "security_evaluated_at")
    op.drop_column("graphical_passwords", "security_status")
    op.drop_column("graphical_passwords", "image_height")
    op.drop_column("graphical_passwords", "image_width")
    op.drop_column("users", "token_version")
