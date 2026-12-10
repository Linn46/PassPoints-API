"""Persist the selected Passpoints tolerance mode.

Revision ID: 0009_tolerance_modes
Revises: 0008_adaptive_tolerance
"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


revision: str = "0009_tolerance_modes"
down_revision: Union[str, Sequence[str], None] = "0008_adaptive_tolerance"
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    for table in ("graphical_passwords", "registration_drafts"):
        op.add_column(
            table,
            sa.Column(
                "tolerance_mode",
                sa.String(length=16),
                server_default="adaptive",
                nullable=False,
            ),
        )


def downgrade() -> None:
    for table in ("registration_drafts", "graphical_passwords"):
        op.drop_column(table, "tolerance_mode")
