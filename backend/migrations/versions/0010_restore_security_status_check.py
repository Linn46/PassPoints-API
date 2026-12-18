"""Restore the graphical password security status check constraint.

Revision ID: 0010_restore_security_status_check
Revises: 0009_security_login_history
"""

from alembic import op
import sqlalchemy as sa


revision = "0010_security_status_ck"
down_revision = "0009_security_login_history"
branch_labels = None
depends_on = None


CONSTRAINT_NAME = "ck_graphical_passwords_security_status"


def upgrade() -> None:
    bind = op.get_bind()
    inspector = sa.inspect(bind)

    existing_constraints = {
        constraint["name"]
        for constraint in inspector.get_check_constraints("graphical_passwords")
    }

    if CONSTRAINT_NAME not in existing_constraints:
        op.create_check_constraint(
            CONSTRAINT_NAME,
            "graphical_passwords",
            "security_status IN ('pending', 'strong', 'weak')",
        )


def downgrade() -> None:
    # La restricción pertenece al esquema definido por la migración 0009.
    # Esta migración únicamente corrige su ausencia en bases existentes.
    pass
