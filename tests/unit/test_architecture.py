import ast
from pathlib import Path


APP_ROOT = Path(__file__).resolve().parents[2] / "app"


def _module_name(path: Path) -> str:
    parts = list(path.relative_to(APP_ROOT.parent).with_suffix("").parts)
    if parts[-1] == "__init__":
        parts.pop()
    return ".".join(parts)


def _imported_names(path: Path) -> list[tuple[int, str]]:
    module_name = _module_name(path)
    package_name = (
        module_name
        if path.name == "__init__.py"
        else module_name.rpartition(".")[0]
    )
    tree = ast.parse(path.read_text(encoding="utf-8"), filename=str(path))
    imports = []

    for node in ast.walk(tree):
        if isinstance(node, ast.Import):
            imports.extend((node.lineno, alias.name) for alias in node.names)
        elif isinstance(node, ast.ImportFrom):
            if node.level:
                package_parts = package_name.split(".")
                parent = package_parts[: len(package_parts) - node.level + 1]
                base = ".".join(parent + (node.module or "").split("."))
            else:
                base = node.module or ""

            if base:
                imports.append((node.lineno, base))
            for alias in node.names:
                if alias.name != "*":
                    imports.append(
                        (node.lineno, ".".join(part for part in (base, alias.name) if part))
                    )

    return imports


def _modules_with_forbidden_imports(
    directory: Path, forbidden_namespaces: tuple[str, ...]
) -> list[str]:
    violations = []
    for path in sorted(directory.rglob("*.py")):
        for line, imported_name in _imported_names(path):
            if any(
                imported_name == namespace
                or imported_name.startswith(f"{namespace}.")
                for namespace in forbidden_namespaces
            ):
                violations.append(
                    f"{path.relative_to(APP_ROOT.parent)}:{line} imports {imported_name}"
                )
    return violations


def test_geometry_does_not_import_api_or_application_layers():
    violations = _modules_with_forbidden_imports(
        APP_ROOT / "geometry",
        ("app.api", "app.application"),
    )

    assert not violations, "\n".join(violations)


def test_application_does_not_import_api_layer():
    violations = _modules_with_forbidden_imports(
        APP_ROOT / "application",
        ("app.api",),
    )

    assert not violations, "\n".join(violations)
