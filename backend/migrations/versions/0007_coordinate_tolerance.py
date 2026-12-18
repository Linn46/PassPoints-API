"""Replace Passpoints grid divisions with coordinate-based tolerance.

Revision ID: 0007_coordinate_tolerance
Revises: 0006_registration_attempts
"""

from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


revision: str = "0007_coordinate_tolerance"
down_revision: Union[str, Sequence[str], None] = "0006_registration_attempts"
branch_labels = None
depends_on = None


def column_exists(table_name: str, column_name: str) -> bool:
    """Comprueba si una columna existe en la tabla."""
    inspector = sa.inspect(op.get_bind())
    columns = [column["name"] for column in inspector.get_columns(table_name)]
    return column_name in columns


def upgrade() -> None:
    # Elimina borradores incompletos del formato anterior.
    op.execute(
        "DELETE FROM registration_drafts WHERE is_completed = FALSE"
    )

    # graphical_passwords
    if not column_exists("graphical_passwords", "encrypted_points"):
        op.add_column(
            "graphical_passwords",
            sa.Column("encrypted_points", sa.Text(), nullable=True),
        )

    if not column_exists("graphical_passwords", "tolerance_radius"):
        op.add_column(
            "graphical_passwords",
            sa.Column(
                "tolerance_radius",
                sa.Integer(),
                server_default="10",
                nullable=False,
            ),
        )

    # registration_drafts
    if not column_exists("registration_drafts", "encrypted_points"):
        op.add_column(
            "registration_drafts",
            sa.Column("encrypted_points", sa.Text(), nullable=True),
        )

    if not column_exists("registration_drafts", "tolerance_radius"):
        op.add_column(
            "registration_drafts",
            sa.Column(
                "tolerance_radius",
                sa.Integer(),
                server_default="10",
                nullable=False,
            ),
        )

    # Elimina las columnas del sistema de tolerancia anterior.
    if column_exists("registration_drafts", "tolerance_grid_divisions"):
        op.drop_column("registration_drafts", "tolerance_grid_divisions")

    if column_exists("users", "tolerance_grid_divisions"):
        op.drop_column("users", "tolerance_grid_divisions")


def downgrade() -> None:
    # Restaura las columnas del sistema anterior.
    if not column_exists("users", "tolerance_grid_divisions"):
        op.add_column(
            "users",
            sa.Column(
                "tolerance_grid_divisions",
                sa.Integer(),
                server_default="5",
                nullable=False,
            ),
        )

    if not column_exists("registration_drafts", "tolerance_grid_divisions"):
        op.add_column(
            "registration_drafts",
            sa.Column(
                "tolerance_grid_divisions",
                sa.Integer(),
                server_default="5",
                nullable=False,
            ),
        )

    # Elimina las columnas incorporadas en esta migración.
    if column_exists("registration_drafts", "tolerance_radius"):
        op.drop_column("registration_drafts", "tolerance_radius")

    if column_exists("registration_drafts", "encrypted_points"):
        op.drop_column("registration_drafts", "encrypted_points")

    if column_exists("graphical_passwords", "tolerance_radius"):
        op.drop_column("graphical_passwords", "tolerance_radius")

    if column_exists("graphical_passwords", "encrypted_points"):
        op.drop_column("graphical_passwords", "encrypted_points")