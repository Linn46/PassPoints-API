Directory structure:
└── linn46-passpoints-api/
├── README.md
├── alembic.ini
├── Dockerfile
├── pytest.ini
├── requirements.txt
├── .dockerignore
├── .env.example
├── app/
│ ├── **init**.py
│ ├── main.py
│ ├── api/
│ │ ├── **init**.py
│ │ ├── exception_handlers.py
│ │ ├── dependencies/
│ │ │ ├── **init**.py
│ │ │ └── authentication.py
│ │ ├── routes/
│ │ │ ├── **init**.py
│ │ │ ├── analysis.py
│ │ │ ├── auth.py
│ │ │ └── health.py
│ │ └── schemas/
│ │ ├── **init**.py
│ │ ├── analysis_request.py
│ │ ├── analysis_response.py
│ │ ├── auth.py
│ │ └── common.py
│ ├── application/
│ │ ├── **init**.py
│ │ ├── analysis/
│ │ │ ├── **init**.py
│ │ │ ├── registry.py
│ │ │ ├── result_mapper.py
│ │ │ ├── security.py
│ │ │ ├── service.py
│ │ │ ├── triangulation.py
│ │ │ └── methods/
│ │ │ ├── **init**.py
│ │ │ ├── delaunay_statistical/
│ │ │ │ ├── **init**.py
│ │ │ │ ├── security.py
│ │ │ │ ├── service.py
│ │ │ │ └── triangulation.py
│ │ │ └── mean_distance_convex_hull/
│ │ │ ├── README.md
│ │ │ ├── **init**.py
│ │ │ ├── convex_hull.py
│ │ │ ├── distances.py
│ │ │ ├── pattern_detector.py
│ │ │ └── service.py
│ │ ├── auth/
│ │ │ ├── **init**.py
│ │ │ ├── credential_security.py
│ │ │ ├── image_selection.py
│ │ │ ├── service.py
│ │ │ └── tokens.py
│ │ └── passpoints/
│ │ ├── **init**.py
│ │ └── method.py
│ ├── core/
│ │ ├── **init**.py
│ │ └── config/
│ │ ├── **init**.py
│ │ ├── image_parameters.py
│ │ ├── settings.py
│ │ └── statistical_parameters.py
│ ├── domain/
│ │ ├── **init**.py
│ │ ├── analysis_method.py
│ │ ├── analysis_result.py
│ │ ├── point.py
│ │ ├── security_assessment.py
│ │ ├── triangle.py
│ │ └── triangulation.py
│ ├── geometry/
│ │ ├── **init**.py
│ │ ├── geometry_utils.py
│ │ ├── delaunay/
│ │ │ ├── **init**.py
│ │ │ ├── converter.py
│ │ │ ├── triangulator.py
│ │ │ └── validator.py
│ │ ├── distance/
│ │ │ ├── **init**.py
│ │ │ ├── euclidean.py
│ │ │ └── matrix.py
│ │ └── triangle/
│ │ ├── **init**.py
│ │ ├── angles.py
│ │ ├── perimeter.py
│ │ ├── sides.py
│ │ └── validation.py
│ ├── infrastructure/
│ │ ├── **init**.py
│ │ └── database/
│ │ ├── **init**.py
│ │ ├── base.py
│ │ ├── session.py
│ │ ├── models/
│ │ │ ├── **init**.py
│ │ │ ├── attempt.py
│ │ │ ├── graphical_password.py
│ │ │ ├── registration.py
│ │ │ ├── study_session.py
│ │ │ └── user.py
│ │ └── repositories/
│ │ ├── **init**.py
│ │ ├── attempt_repository.py
│ │ ├── graphical_password_repository.py
│ │ ├── study_session_repository.py
│ │ └── user_repository.py
│ ├── reporting/
│ │ ├── **init**.py
│ │ ├── console.py
│ │ └── models.py
│ └── statistics/
│ ├── **init**.py
│ ├── hypothesis.py
│ ├── statistical_utils.py
│ ├── angle_test/
│ │ ├── **init**.py
│ │ ├── critical_region.py
│ │ ├── normal_distribution.py
│ │ ├── standardization.py
│ │ ├── statistic.py
│ │ └── test.py
│ ├── mean_distance_convex_hull/
│ │ └── tests.py
│ └── perimeter_test/
│ ├── **init**.py
│ ├── critical_region.py
│ ├── johnson_sb.py
│ ├── statistic.py
│ ├── test.py
│ └── transformation.py
├── backups/
│ ├── passpoints_backup.backup
│ └── passpoints_backup.sql
├── docs/
│ ├── capitulo_3.zip
│ ├── diagrama-casos-uso.puml
│ ├── capitulo_3/
│ │ └── README.md
│ └── figuras/
│ ├── README.md
│ ├── 01_listar_imagenes.py
│ ├── 02_extraer_fondo.py
│ ├── 03_dibujar_puntos.py
│ ├── figura_01_coordenadas.py
│ ├── figura_cap2.zip
│ ├── generar_figuras_capitulo_2.py
│ ├── seleccion_agrupada_analisis.json
│ ├── seleccion_capitulo_2_analisis.json
│ ├── seleccion_lineal_analisis.json
│ └── seleccion_regular_analisis.json
├── frontend/
│ ├── index.html
│ ├── css/
│ │ ├── account.css
│ │ ├── auth.css
│ │ ├── home.css
│ │ └── style.css
│ ├── js/
│ │ ├── account.js
│ │ ├── api.js
│ │ ├── app.js
│ │ ├── auth.js
│ │ ├── home.js
│ │ ├── image-selector.js
│ │ ├── point-selector.js
│ │ └── visualization/
│ │ └── delaunay-view.js
│ └── views/
│ ├── account.html
│ ├── auth.html
│ └── home.html
├── migrations/
│ ├── env.py
│ ├── script.py.mako
│ └── versions/
│ ├── 0001_initial_persistence.py
│ ├── 0002_user_email.py
│ ├── 0003_backfill_graphical_password_hash.py
│ ├── 0004_user_graphical_repetition.py
│ ├── 0005_user_tolerance.py
│ ├── 0006_registration_attempts.py
│ ├── 0007_coordinate_tolerance.py
│ ├── 0008_adaptive_tolerance.py
│ └── 0009_tolerance_modes.py
├── reports/
│ └── .gitkeep
├── scripts/
│ └── audit/
│ ├── audit_reference_patterns.py
│ └── run_audit.py
├── test_data/
│ └── patterns/
│ ├── audit_cases.json
│ └── reference_patterns.json
└── tests/
├── **init**.py
├── test_environment.py
├── e2e/
│ └── **init**.py
├── frontend/
│ ├── email_validation.test.cjs
│ ├── image_selector.test.cjs
│ └── point_selector.test.cjs
├── integration/
│ ├── **init**.py
│ ├── api/
│ │ ├── test_analysis.py
│ │ ├── test_analysis_error_handling.py
│ │ ├── test_auth.py
│ │ ├── test_auth_graphical_only.py
│ │ ├── test_auth_image_options.py
│ │ └── test_reference_patterns.py
│ ├── application/
│ │ ├── **init**.py
│ │ └── test_analysis.py
│ └── database/
│ ├── conftest.py
│ └── test_persistence.py
├── performance/
│ ├── **init**.py
│ └── test_analysis_performance.py
└── unit/
├── **init**.py
├── test_home_translations.py
├── application/
│ ├── **init**.py
│ ├── test_analysis.py
│ ├── test_auth_coordinate_tolerance.py
│ ├── test_auth_image_selection.py
│ ├── test_passpoints.py
│ ├── test_passpoints_tolerance.py
│ ├── test_security.py
│ └── analysis/
│ └── methods/
│ ├── **init**.py
│ └── mean_distance_convex_hull/
│ ├── **init**.py
│ └── test_passpoint_patterns.py
├── domain/
│ └── **init**.py
├── geometry/
│ ├── **init**.py
│ ├── test_angles.py
│ ├── test_delaunay.py
│ ├── test_delaunay_validation.py
│ ├── test_distance.py
│ └── test_perimeter.py
├── infrastructure/
│ └── test_database_session.py
├── reporting/
│ └── test_console.py
└── statistics/
├── **init**.py
├── angle_test/
│ ├── **init**.py
│ ├── test.py
│ └── test_standardization.py
└── perimeter_test/
├── **init**.py
├── test.py
└── test_johnson_sb.py

Files Content:

================================================
FILE: README.md
================================================

# Passpoints API

API desarrollada con FastAPI para el análisis y autenticación mediante contraseñas gráficas Passpoints de cinco puntos.

Actualmente, el proyecto implementa dos metodologías de análisis independientes: (1) triangulación de Delaunay, con métricas de perímetros y ángulos y sus pruebas estadísticas; y (2) distancia media y envolvente convexa (DM/PEC/AEC), con contrastes estadísticos calibrados según las resoluciones documentadas. Ambas identifican patrones potencialmente débiles sin mezclar sus criterios científicos.

La metodología DM/PEC/AEC requiere exactamente cinco puntos distintos. DM está calibrado para 800×480, 1366×768 y 1920×1080; PEC y AEC solo para 1920×1080. Esta metodología clasifica agrupamiento y regularidad en las colas respaldadas experimentalmente; no clasifica patrones lineales (Line). La ausencia de detección no demuestra aleatoriedad.

## Arquitectura

El proyecto utiliza una arquitectura modular en la que se comparten los componentes generales del sistema, mientras que cada metodología científica mantiene su propia implementación.

    app/
    ├── api/
    ├── application/
    │   └── analysis/
    │       ├── methods/
    │       │   ├── delaunay_statistical/
    │       │   │   ├── service.py
    │       │   │   ├── security.py
    │       │   │   └── triangulation.py
    │       │   │
    │       │   └── mean_distance_convex_hull/
    │       │       └──
    │       │
    │       ├── registry.py
    │       ├── result_mapper.py
    │       ├── security.py
    │       ├── service.py
    │       └── triangulation.py
    │
    ├── core/
    ├── domain/
    ├── geometry/
    ├── infrastructure/
    ├── reporting/
    └── main.py

### Metodología

Una de las metodologias corresponde al análisis basado en:

- Triangulación de Delaunay.
- Perímetros de los triángulos de Delaunay.
- Ángulos máximos.
- Pruebas estadísticas.
- Evaluación de seguridad.
- Clasificación de patrones potencialmente débiles.

Su implementación se encuentra en:

    app/application/analysis/methods/delaunay_statistical/

La metodología DM/PEC/AEC se implementa en:

    app/application/analysis/methods/mean_distance_convex_hull/

### Componentes compartidos

Los componentes que son independientes de una metodología específica se reutilizan dentro del sistema. Entre ellos se encuentran:

- Entidades y objetos del dominio.
- Validación de puntos.
- Geometría común.
- Configuración.
- Infraestructura de persistencia.
- Repositorios.
- API.
- Autenticación.
- Utilidades comunes.

La lógica científica específica de cada metodología debe permanecer separada.

## Requisitos

Para ejecutar el proyecto localmente se necesita:

- Python 3.14 o compatible.
- PostgreSQL.
- Git.
- Dependencias especificadas en `requirements.txt`.

Docker también está disponible como alternativa para ejecutar la API.

## Instalación desde cero

### 1. Clonar el proyecto

```
    git clone <repository-url>
    cd passpoints-api
```

Si el repositorio ya fue descargado:

```
    cd passpoints-api
```

### 2. Crear el entorno virtual

```
    python3 -m venv .venv
```

Activar el entorno virtual:

```
    source .venv/bin/activate
```

### 3. Instalar las dependencias

```
    python -m pip install --upgrade pip

    python -m pip install -r requirements.txt
```

## Configuración de PostgreSQL

El proyecto utiliza PostgreSQL para la persistencia de los datos.

Antes de ejecutar las migraciones, PostgreSQL debe estar instalado y ejecutándose.

### Crear la base de datos

Crear una base de datos llamada `passpoints`:

```
    CREATE DATABASE passpoints;
```

El usuario y la contraseña utilizados dependen de la instalación local de PostgreSQL.

### Configurar `DATABASE_URL`

En Bash:

```
    export DATABASE_URL="postgresql+psycopg://<usuario>:<clave>@localhost:5432/passpoints"
```

Sustituye `<usuario>` y `<clave>` por las credenciales correspondientes a tu instalación de PostgreSQL.

No coloques credenciales reales en el README ni las subas al repositorio.
Puedes comprobar que la variable quedó configurada con:

```
    echo "$DATABASE_URL"
```

### Comprobar la conexión

Ejecuta:

```
    python -c "import os; from sqlalchemy import create_engine, text; e=create_engine(os.environ['DATABASE_URL']); print(e.connect().execute(text('select 1')).scalar()); e.dispose()"
```

Si la conexión es correcta, debe mostrarse:

    1

## Configuración de autenticación

La autenticación utiliza `AUTH_TOKEN_SECRET` para la generación y validación de los tokens.

Genera un secreto aleatorio:

```
    export AUTH_TOKEN_SECRET="$(python -c 'import secrets; print(secrets.token_urlsafe(48))')"
```

Puedes comprobar que existe con:

```
    echo "$AUTH_TOKEN_SECRET"
```

No compartas este valor ni lo almacenes directamente en el repositorio.
La secuencia de coordenadas se cifra con una clave derivada de este secreto;
mantén el mismo valor al reiniciar o desplegar la API. Si se pierde o se
reemplaza, las credenciales gráficas existentes deberán registrarse de nuevo.
Las credenciales del método anterior guardan posiciones en celdas y no pueden
convertirse a coordenadas; antes de actualizar otra base con cuentas antiguas,
planifica su restablecimiento explícito. La migración elimina los registros de
inscripción que quedaron pendientes con el formato antiguo.

## Ejecutar las migraciones

Una vez configurada la conexión con PostgreSQL:

```
    python -m alembic upgrade head
```

Este comando aplica las migraciones existentes y crea o actualiza las tablas necesarias de la base de datos.

## Ejecutar la API

Con el entorno virtual activado y las variables de entorno configuradas:

```
    uvicorn app.main:app --reload --port 8001
```

La API estará disponible en:

    http://localhost:8001

La documentación interactiva de FastAPI estará disponible en:

    http://localhost:8001/docs

También puede consultarse el esquema OpenAPI en:

    http://localhost:8001/openapi.json

## Frontend

El proyecto contiene un frontend ubicado en:

    frontend/

Para ejecutarlo mediante el servidor HTTP incluido en Python:

    python -m http.server 5500 -d frontend

El frontend estará disponible en:

    http://localhost:5500

La API debe permanecer ejecutándose en otra terminal.

## Endpoints principales

### Health check

    GET /health

Comprueba que la API se encuentra disponible.

### Análisis Passpoints

    POST /api/v1/analysis

Analiza una contraseña gráfica Passpoints formada por cinco puntos.

El análisis valida los puntos y aplica la metodología basada en Delaunay para obtener las métricas y clasificación correspondientes.

### Registro

    POST /auth/register

Registra un usuario y su credencial gráfica Passpoints.

La contraseña gráfica debe estar formada por cinco puntos. El análisis geométrico es opcional: los métodos aparecen deseleccionados y el usuario puede guardar la contraseña sin ejecutar un análisis.

La selección inicial establece la contraseña y cuenta como el primer acierto. Cada intento posterior se guarda en la base de datos con su resultado y la racha actual, sin conservar los puntos ingresados. Un intento incorrecto reinicia la racha; el perfil solo se crea al acumular tres secuencias correctas consecutivas. Por eso, si la primera confirmación falla, hacen falta tres confirmaciones correctas adicionales.

Al registrar la contraseña, el usuario puede elegir entre dos modos de tolerancia. En modo automático, el radio se adapta a la desviación máxima observada en las confirmaciones correctas, con un margen de 2 píxeles, y queda entre 5 y 30 píxeles. En modo manual, el usuario elige un radio dentro de ese mismo intervalo y el sistema lo conserva sin calibrarlo. Ambos modos respetan la distancia entre los puntos para evitar que sus zonas de tolerancia se superpongan. El método y el radio elegidos se guardan con la credencial y se utilizan en los inicios de sesión posteriores. Las cuentas existentes se mantienen en modo automático.

El endpoint devuelve un identificador de registro pendiente. Envía cada confirmación por separado a `POST /auth/register/{registration_id}/repetitions`; puedes cancelar el proceso y reiniciar la contraseña con `DELETE /auth/register/{registration_id}`.

Al completar el registro se conserva el resultado de cada repetición (acierto o fallo, racha consecutiva y fecha), sin guardar las coordenadas de los intentos. El feed muestra un gráfico de la racha durante el registro, el total de intentos, los fallos y el número de intentos hasta alcanzar tres aciertos consecutivos. Esta conclusión describe únicamente la práctica realizada durante el registro; no es una medida general de seguridad de la contraseña. Las cuentas anteriores a este historial muestran que no hay datos detallados disponibles.

El historial se obtiene de forma autenticada mediante `GET /auth/repetition-history`, usando el token Bearer de la sesión.

### Login

    POST /auth/login

Autentica al usuario mediante su credencial Passpoints.

Cuando la autenticación es correcta, el sistema devuelve un token de autenticación.

### Documentación OpenAPI

    GET /docs

Proporciona la documentación interactiva de los endpoints mediante Swagger UI.

## Análisis de una contraseña Passpoints

El flujo depende de la metodología seleccionada:

- **Delaunay:** cinco puntos, validación geométrica, triangulación, cálculo de perímetros y ángulos, y aplicación de las pruebas estadísticas correspondientes.
- **DM/PEC/AEC:** cinco puntos distintos, cálculo de distancia media y métricas de envolvente convexa, y evaluación mediante los contrastes estadísticos calibrados para las resoluciones admitidas.

Las dos metodologías mantienen criterios y resultados diferenciados; no se deben interpretar como una única secuencia de pruebas.
Evaluación de patrones
│
▼
Resultado del análisis

La aplicación trabaja con contraseñas formadas por exactamente cinco puntos.

Las coordenadas recibidas corresponden a posiciones dentro de la imagen utilizada por el sistema.

## Ejemplo de petición de análisis

    {
      "points": [
        { "x": 100, "y": 100 },
        { "x": 500, "y": 100 },
        { "x": 500, "y": 500 },
        { "x": 100, "y": 500 },
        { "x": 300, "y": 300 }
      ],
      "image_width": 1920,
      "image_height": 1080,
      "alpha": 0.05
    }

Los puntos deben cumplir las restricciones de validación establecidas por la API.

## Autenticación Passpoints

La autenticación utiliza la contraseña gráfica como credencial.

Durante el registro se almacenan los datos necesarios para verificar posteriormente la credencial sin guardar directamente los puntos originales como una contraseña en texto plano.

El sistema utiliza un `verifier` para la credencial gráfica y mecanismos de protección criptográfica para su almacenamiento.

El login devuelve un bearer token JWT cuando la autenticación es exitosa.

La configuración necesaria para ejecutar los flujos de autenticación incluye:

    export DATABASE_URL="postgresql+psycopg://<usuario>:<clave>@localhost:5432/passpoints"
    export AUTH_TOKEN_SECRET="$(python -c 'import secrets; print(secrets.token_urlsafe(48))')"

## Pruebas

Para ejecutar la suite de pruebas:

    python -m pytest -v

También se pueden ejecutar grupos específicos de pruebas:

    python -m pytest tests/unit -v

Las pruebas del proyecto incluyen diferentes niveles de validación, entre ellos:

- Pruebas unitarias.
- Pruebas de integración.
- Pruebas de geometría.
- Pruebas de análisis.
- Pruebas estadísticas.
- Pruebas de rendimiento.

Las pruebas que requieren PostgreSQL necesitan que `DATABASE_URL` esté correctamente configurada.

## Estado actual

El proyecto contiene dos metodologías de análisis implementadas: Delaunay y DM/PEC/AEC. La arquitectura mantiene separada la lógica científica de ambas. La disponibilidad de una metodología en el endpoint de análisis no implica que ambas se ejecuten automáticamente en todos los flujos de la aplicación; la selección depende del método solicitado por cada operación.

En DM/PEC/AEC, la ausencia de un patrón clasificado no equivale a demostrar aleatoriedad. Asimismo, un rechazo estadístico de la hipótesis nula (H0) no basta por sí solo para asignar un patrón concreto: la clasificación se limita a las colas y categorías respaldadas por la calibración experimental. Los rechazos que no permiten una atribución respaldada deben informarse como tales, sin etiquetarlos como aleatorios ni asignarles otro patrón.

El estado de la suite completa de pruebas puede depender de la configuración local de PostgreSQL y de los contratos actuales de autenticación. Por ello, antes de considerar una ejecución completamente verificada, deben configurarse las variables de entorno y ejecutarse las pruebas en el entorno correspondiente.

## Docker

El proyecto incluye un `Dockerfile`.

Construir la imagen:

    docker build -t passpoints-api .

Ejecutar el contenedor:

    docker run --rm -p 8000:8000 passpoints-api

Si la ejecución mediante Docker requiere variables de entorno, deben proporcionarse al contenedor mediante la configuración correspondiente de Docker.

## Flujo de desarrollo recomendado

Para trabajar con el proyecto desde cero:

```
    cd passpoints-api

    python3 -m venv .venv
    source .venv/bin/activate

    python -m pip install --upgrade pip
    python -m pip install -r requirements.txt

    export DATABASE_URL="postgresql+psycopg://<usuario>:<clave>@localhost:5432/passpoints"
    export AUTH_TOKEN_SECRET="$(python -c 'import secrets; print(secrets.token_urlsafe(48))')"

    python -c "import os; from sqlalchemy import create_engine, text; e=create_engine(os.environ['DATABASE_URL']); print(e.connect().execute(text('select 1')).scalar()); e.dispose()"

    python -m alembic upgrade head

    python -m pytest -v

    uvicorn app.main:app --reload --port 8001
```

En otra terminal, con el entorno virtual activado:

```
    python -m http.server 5500 -d frontend
```

Después:

    API:
    http://localhost:8001

    Swagger:
    http://localhost:8001/docs

    Frontend:
    http://localhost:5500

## Buenas prácticas

- No almacenar contraseñas, claves de PostgreSQL ni secretos en el repositorio.
- No publicar `DATABASE_URL` con credenciales reales.
- No publicar `AUTH_TOKEN_SECRET`.
- Mantener separada la lógica científica específica de cada metodología.
- Reutilizar componentes comunes cuando realmente sean compartidos.
- No duplicar infraestructura innecesariamente.
- Mantener las pruebas asociadas a cada componente y metodología.
- Ejecutar las pruebas antes de realizar cambios importantes en el proyecto.

## Licencia

Este proyecto forma parte del trabajo académico relacionado con el análisis y autenticación mediante contraseñas gráficas Passpoints.

================================================
FILE: alembic.ini
================================================
[alembic]
script_location = %(here)s/migrations
prepend_sys_path = .
sqlalchemy.url =

[loggers]
keys = root,sqlalchemy,alembic

[handlers]
keys = console

[formatters]
keys = generic

[logger_root]
level = WARN
handlers = console
qualname =

[logger_sqlalchemy]
level = WARN
handlers =
qualname = sqlalchemy.engine

[logger_alembic]
level = INFO
handlers =
qualname = alembic

[handler_console]
class = StreamHandler
args = (sys.stderr,)
level = NOTSET
formatter = generic

[formatter_generic]
format = %(levelname)-5.5s [%(name)s] %(message)s
datefmt = %H:%M:%S

================================================
FILE: Dockerfile
================================================
FROM python:3.14-slim

ENV PYTHONDONTWRITEBYTECODE=1 \
 PYTHONUNBUFFERED=1

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY app ./app

EXPOSE 8000

CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]

================================================
FILE: pytest.ini
================================================
[pytest]
testpaths = tests
pythonpath = .
python*files = test*_.py test.py
python_classes = Test_
python*functions = test*\*

addopts =
-ra
--html=reports/test-report.html
--self-contained-html

================================================
FILE: requirements.txt
================================================
annotated-doc==0.0.5
annotated-types==0.8.0
anyio==4.15.1
certifi==2026.7.22
click==8.5.0
cryptography>=43.0,<47.0
colorama==0.4.6
fastapi==0.141.1
h11==0.16.0
httpcore==1.0.9
httptools==0.8.0
httpx==0.28.1
idna==3.19
iniconfig==2.3.0
Jinja2==3.1.6
MarkupSafe==3.0.3
numpy==2.5.3
packaging==26.3
pluggy==1.6.0
pydantic==2.13.5
pydantic_core==2.46.5
Pygments==2.21.0
pytest==9.1.1
pytest-html==4.2.0
pytest-metadata==3.1.1
python-dotenv==1.2.3
PyYAML==6.0.3
scipy==1.18.1
SQLAlchemy>=2.0,<3.0
alembic>=1.13,<2.0
argon2-cffi>=23.1,<26
PyJWT>=2.10,<3.0
psycopg[binary]>=3.2,<4.0
starlette==1.6.0
typing-inspection==0.4.4
typing_extensions==4.16.0
uvicorn==0.53.0
watchfiles==1.2.0
websockets==17.1

================================================
FILE: .dockerignore
================================================
.venv/
**pycache**/
.pytest_cache/
.git/
.gitignore
.dockerignore
tests/
test_data/
reports/
docs/
\*.py[cod]
.env

================================================
FILE: .env.example
================================================
DATABASE_URL=postgresql+psycopg://USER:PASSWORD@localhost:5432/passpoints

================================================
FILE: app/**init**.py
================================================
[Empty file]

================================================
FILE: app/main.py
================================================
from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.exceptions import RequestValidationError
from fastapi.middleware.cors import CORSMiddleware

from app.api.routes.analysis import router as analysis_router
from app.api.routes.auth import router as auth_router
from app.api.routes.health import router as health_router
from app.api.exception_handlers import (
delaunay_validation_error_handler,
request_validation_error_handler,
)
from app.core.config.settings import settings
from app.geometry.delaunay.validator import DelaunayValidationError
from app.infrastructure.database.session import dispose_database_engine

@asynccontextmanager
async def lifespan(\_: FastAPI):
try:
yield
finally:
dispose_database_engine()

app = FastAPI(
title=settings.app_name,
version=settings.app_version,
description=(
"API para el análisis geométrico y estadístico "
"de contraseñas gráficas Passpoints."
),
lifespan=lifespan,
)

app.add_exception_handler(
DelaunayValidationError,
delaunay_validation_error_handler,
)

app.add_exception_handler(
RequestValidationError,
request_validation_error_handler,
)

app.add_middleware(
CORSMiddleware,
allow_origins=[
"http://127.0.0.1:5500",
"http://localhost:5500",
],
allow_credentials=False,
allow_methods=["*"],
allow_headers=["*"],
)

app.include_router(
analysis_router,
prefix="/api/v1",
)

app.include_router(health_router)
app.include_router(auth_router)

================================================
FILE: app/api/**init**.py
================================================
[Empty file]

================================================
FILE: app/api/exception_handlers.py
================================================
from fastapi import Request, status
from fastapi.responses import JSONResponse
from fastapi.exceptions import RequestValidationError

from app.geometry.delaunay.validator import DelaunayValidationError

async def delaunay_validation_error_handler(
request: Request, exc: DelaunayValidationError
) -> JSONResponse:
"""
Handle DelaunayValidationError exceptions and return a user-friendly response.
"""
return JSONResponse(
status_code=status.HTTP_400_BAD_REQUEST,
content={
"error": "Validation Error",
"message": exc.message,
"type": exc.validation_type,
"details": exc.details,
},
)

async def request_validation_error_handler(
request: Request, exc: RequestValidationError
) -> JSONResponse:
"""
Return concise request validation errors without echoing submitted input.
"""
errors = []
for error in exc.errors():
field_path = ".".join(str(x) for x in error["loc"])
message = error["msg"]
if message.startswith("Value error, "):
message = message.removeprefix("Value error, ")

        errors.append({
            "field": field_path,
            "message": message,
            "type": error["type"],
        })

    return JSONResponse(
        status_code=status.HTTP_422_UNPROCESSABLE_CONTENT,
        content={
            "error": "Request Validation Error",
            "message": "Invalid request data provided.",
            "errors": errors,
        },
    )

================================================
FILE: app/api/dependencies/**init**.py
================================================
[Empty file]

================================================
FILE: app/api/dependencies/authentication.py
================================================
from typing import Annotated
from uuid import UUID

import jwt
from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from sqlalchemy.orm import Session

from app.core.config.settings import settings
from app.infrastructure.database.models.user import User
from app.infrastructure.database.session import get_db_session

\_bearer_scheme = HTTPBearer(auto_error=False)

def get_current_user(
credentials: Annotated[
HTTPAuthorizationCredentials | None, Depends(_bearer_scheme)
],
session: Annotated[Session, Depends(get_db_session)],
) -> User:
if credentials is None:
raise HTTPException(
status_code=status.HTTP_401_UNAUTHORIZED,
detail="Authentication required.",
headers={"WWW-Authenticate": "Bearer"},
)
if len(settings.auth_token_secret.encode("utf-8")) < 32:
raise HTTPException(
status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
detail="Authentication is not configured.",
)

    try:
        claims = jwt.decode(
            credentials.credentials,
            settings.auth_token_secret,
            algorithms=["HS256"],
            options={"require": ["exp", "sub"]},
        )
        user_id = UUID(claims["sub"])
    except (jwt.InvalidTokenError, KeyError, TypeError, ValueError) as error:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid authentication credentials.",
            headers={"WWW-Authenticate": "Bearer"},
        ) from error

    user = session.get(User, user_id)
    if user is None or not user.is_active:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid authentication credentials.",
            headers={"WWW-Authenticate": "Bearer"},
        )
    return user

================================================
FILE: app/api/routes/**init**.py
================================================
[Empty file]

================================================
FILE: app/api/routes/analysis.py
================================================
from fastapi import APIRouter

from app.api.schemas.analysis_request import AnalysisRequest
from app.api.schemas.analysis_response import (
AnalysisResponse,
AngleTestResponse,
PatternDetailResponse,
PerimeterTestResponse,
PointResponse,
SecurityResponse,
TriangleResponse,
)
from app.domain.point import Point
from app.application.analysis.service import AnalysisService

def \_single_response(
points,
request: AnalysisRequest,
result,
) -> AnalysisResponse:
return AnalysisResponse(
points=[
PointResponse(
x=point.x,
y=point.y,
)
for point in points
],
triangles=[
TriangleResponse(
vertices=[
PointResponse(
x=point.x,
y=point.y,
)
for point in triangle.vertices
]
)
for triangle in result.triangulation.triangles
],
average_perimeter=result.average_perimeter,
average_max_angle=result.average_max_angle,
perimeter_test=PerimeterTestResponse(
statistic=result.perimeter_test.statistic,
critical_value=result.perimeter_test.critical_value,
alpha=result.perimeter_test.alpha,
reject_null=result.perimeter_test.reject_null,
),
angle_test=AngleTestResponse(
average_max_angle=result.angle_test.average_max_angle,
statistic=result.angle_test.statistic,
critical_value=result.angle_test.critical_value,
alpha=result.angle_test.alpha,
reject_null=result.angle_test.reject_null,
applicable=result.angle_test.applicable,
),
security=SecurityResponse(
is_weak=result.security.is_weak,
level=result.security.level,
patterns=result.security.patterns,
title=result.security.title,
explanation=result.security.explanation,
pattern_details=[
PatternDetailResponse(
pattern_id=detail.pattern_id,
methods=list(detail.methods),
)
for detail in result.security.pattern_details
],
),
)

def \_pattern_id(pattern: str) -> str:
return {
"agrupado": "clustered",
"Patrón agrupado": "clustered",
"regular": "regular",
"Patrón regular": "regular",
"Patrón Line": "linear",
"Patrón Diag": "diagonal",
"Patrón Line": "linear",
"Patrón angular": "angular",
}.get(pattern, pattern)

def \_aggregate_security(results):
patterns = []
pattern_ids = set()
detail_methods: dict[str, list[str]] = {}
for result in results:
for pattern in result.security.patterns:
pattern_id = \_pattern_id(pattern)
if pattern_id not in pattern_ids:
patterns.append(pattern)
pattern_ids.add(pattern_id)
for detail in result.security.pattern_details:
methods = detail_methods.setdefault(detail.pattern_id, [])
methods.extend(method for method in detail.methods if method not in methods)

    is_weak = any(result.security.is_weak for result in results)
    level = "Baja" if is_weak else "Alta"
    title = "Contraseña no segura" if is_weak else "Contraseña sin patrón débil detectado"
    explanation_parts = [
        f"{result.method}: {result.security.explanation}"
        for result in results
        if getattr(result, "security", None) is not None
    ]

    return SecurityResponse(
        is_weak=is_weak,
        level=level,
        patterns=patterns,
        pattern_details=[
            PatternDetailResponse(pattern_id=pattern_id, methods=methods)
            for pattern_id, methods in detail_methods.items()
        ],
        title=title,
        explanation=" ".join(explanation_parts) if explanation_parts else "Sin explicación disponible.",
    )

router = APIRouter(
prefix="/analysis",
tags=["Analysis"],
)

analysis_service = AnalysisService()

@router.post(
"",
response_model=AnalysisResponse,
)
def analyze(request: AnalysisRequest) -> AnalysisResponse:

    points = [
        Point(
            x=point.x,
            y=point.y,
        )
        for point in request.points
    ]

    selected_methods = list(request.methods or [request.method] or ["delaunay_statistical"])
    results = []
    for method_name in selected_methods:
        result = analysis_service.analyze(
            points=points,
            image_width=request.image_width,
            image_height=request.image_height,
            alpha=request.alpha,
            method=method_name,
        )
        results.append(result)

    if len(results) == 1:
        result = results[0]
        if getattr(result, "method", None) == "mean_distance_convex_hull":
            security = result.security
            return AnalysisResponse(
                points=[
                    PointResponse(
                        x=point.x,
                        y=point.y,
                    )
                    for point in points
                ],
                triangles=[],
                average_perimeter=None,
                average_max_angle=None,
                perimeter_test=PerimeterTestResponse(
                    statistic=None,
                    critical_value=None,
                    alpha=request.alpha,
                    reject_null=False,
                    applicable=False,
                ),
                angle_test=AngleTestResponse(
                    average_max_angle=None,
                    statistic=None,
                    critical_value=None,
                    alpha=request.alpha,
                    reject_null=False,
                    applicable=False,
                ),
                security=SecurityResponse(
                    is_weak=security.is_weak,
                    level=security.level,
                    patterns=security.patterns,
                    title=security.title,
                    explanation=security.explanation,
                    pattern_details=[
                        PatternDetailResponse(
                            pattern_id=detail.pattern_id,
                            methods=list(detail.methods),
                        )
                        for detail in security.pattern_details
                    ],
                ),
            )
        return _single_response(points, request, result)

    delaunay_result = next((result for result in results if getattr(result, "method", None) == "delaunay_statistical"), results[0])
    combined_security = _aggregate_security(results)

    return AnalysisResponse(
        points=[
            PointResponse(
                x=point.x,
                y=point.y,
            )
            for point in points
        ],
        triangles=[
            TriangleResponse(
                vertices=[
                    PointResponse(
                        x=point.x,
                        y=point.y,
                    )
                    for point in triangle.vertices
                ]
            )
            for triangle in delaunay_result.triangulation.triangles
        ],
        average_perimeter=delaunay_result.average_perimeter,
        average_max_angle=delaunay_result.average_max_angle,
        perimeter_test=PerimeterTestResponse(
            statistic=delaunay_result.perimeter_test.statistic,
            critical_value=delaunay_result.perimeter_test.critical_value,
            alpha=delaunay_result.perimeter_test.alpha,
            reject_null=delaunay_result.perimeter_test.reject_null,
        ),
        angle_test=AngleTestResponse(
            average_max_angle=delaunay_result.angle_test.average_max_angle,
            statistic=delaunay_result.angle_test.statistic,
            critical_value=delaunay_result.angle_test.critical_value,
            alpha=delaunay_result.angle_test.alpha,
            reject_null=delaunay_result.angle_test.reject_null,
            applicable=delaunay_result.angle_test.applicable,
        ),
        security=combined_security,
    )

================================================
FILE: app/api/routes/auth.py
================================================
from uuid import UUID
from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException, Response
from sqlalchemy.orm import Session

from app.api.dependencies.authentication import get_current_user
from app.api.schemas.auth import (
AuthenticationResponse,
LoginImagesRequest,
LoginImagesResponse,
LoginRequest,
RegisterRequest,
RegisterRepetitionRequest,
RepetitionAttemptResponse,
RepetitionHistoryResponse,
RegistrationProgressResponse,
UserResponse,
)
from app.infrastructure.database.models.user import User
from app.application.auth.image_selection import (
InsufficientImageCatalogError,
RegisteredImageUnavailableError,
)
from app.application.auth.service import (
AuthService,
DuplicateAccountError,
InvalidAuthenticationError,
InvalidRegistrationError,
InvalidSelectionError,
RegistrationProgress,
)
from app.application.auth.tokens import ACCESS_TOKEN_TTL_SECONDS, TokenConfigurationError
from app.infrastructure.database.session import get_db_session

router = APIRouter(prefix="/auth", tags=["Authentication"])

def get_auth_service(
session: Annotated[Session, Depends(get_db_session)],
) -> AuthService:
return AuthService(session)

def make_response(user, token: str, expires_in: int) -> AuthenticationResponse:
return AuthenticationResponse(
access_token=token,
expires_in=expires_in,
user=UserResponse(id=str(user.id), username=user.username, email=user.email),
)

def make_registration_progress(
progress: RegistrationProgress,
) -> RegistrationProgressResponse:
return RegistrationProgressResponse(
registration_id=str(progress.registration_id),
completed=progress.user is not None,
attempt_correct=progress.attempt_correct,
consecutive_successes=progress.consecutive_successes,
access_token=progress.token,
expires_in=ACCESS_TOKEN_TTL_SECONDS if progress.token else None,
user=(
UserResponse(
id=str(progress.user.id),
username=progress.user.username,
email=progress.user.email,
)
if progress.user is not None
else None
),
)

@router.post("/register", response_model=RegistrationProgressResponse, status_code=201)
def register(
request: RegisterRequest,
service: Annotated[AuthService, Depends(get_auth_service)],
) -> RegistrationProgressResponse:
try:
points = [(point.x, point.y) for point in request.points]
if request.repetition_count is None:
progress = service.register_immediately(
request.username,
request.email,
request.image_id,
request.image_width,
request.image_height,
points,
[
[(point.x, point.y) for point in confirmation]
for confirmation in request.confirmation_points
],
request.tolerance_mode,
request.tolerance_radius,
)
else:
progress = service.start_registration(
request.username,
request.email,
request.image_id,
request.image_width,
request.image_height,
points,
request.tolerance_mode,
request.tolerance_radius,
)
except DuplicateAccountError as error:
raise HTTPException(409, "Username or email already registered.") from error
except InvalidSelectionError as error:
raise HTTPException(
422, str(error) or "Invalid Passpoints selection."
) from error
except TokenConfigurationError as error:
raise HTTPException(
503,
"Authentication is not configured. Set AUTH_TOKEN_SECRET to at least 32 bytes and restart the API.",
) from error
return make_registration_progress(progress)

@router.post(
"/register/{registration_id}/repetitions",
response_model=RegistrationProgressResponse,
)
def register_repetition(
registration_id: UUID,
request: RegisterRepetitionRequest,
service: Annotated[AuthService, Depends(get_auth_service)],
) -> RegistrationProgressResponse:
try:
progress = service.register_repetition(
registration_id, [(point.x, point.y) for point in request.points]
)
except InvalidRegistrationError as error:
raise HTTPException(404, "Registration session not found or already completed.") from error
except DuplicateAccountError as error:
raise HTTPException(409, "Username or email already registered.") from error
except TokenConfigurationError as error:
raise HTTPException(
503,
"Authentication is not configured. Set AUTH_TOKEN_SECRET to at least 32 bytes and restart the API.",
) from error
return make_registration_progress(progress)

@router.delete("/register/{registration_id}", status_code=204)
def cancel_registration(
registration_id: UUID,
service: Annotated[AuthService, Depends(get_auth_service)],
) -> Response:
service.cancel_registration(registration_id)
return Response(status_code=204)

@router.get("/repetition-history", response_model=RepetitionHistoryResponse)
def repetition_history(
user: Annotated[User, Depends(get_current_user)],
service: Annotated[AuthService, Depends(get_auth_service)],
) -> RepetitionHistoryResponse:
attempts = service.get_repetition_history(user.id)
if attempts is None:
return RepetitionHistoryResponse(
has_history=False,
attempts=[],
total_attempts=0,
failures=0,
attempts_to_goal=None,
)
response_attempts = [
RepetitionAttemptResponse(
attempt_number=attempt.attempt_number,
is_correct=attempt.is_correct,
consecutive_successes=attempt.consecutive_successes,
created_at=attempt.created_at,
)
for attempt in attempts
]
return RepetitionHistoryResponse(
has_history=bool(response_attempts),
attempts=response_attempts,
total_attempts=len(response_attempts),
failures=sum(not attempt.is_correct for attempt in attempts),
attempts_to_goal=next(
(
attempt.attempt_number
for attempt in attempts
if attempt.consecutive_successes >= 3
),
None,
),
)

@router.post("/login-images", response_model=LoginImagesResponse)
def login_images(
request: LoginImagesRequest,
service: Annotated[AuthService, Depends(get_auth_service)],
) -> LoginImagesResponse:
try:
image_ids = service.login_image_options(request.email, request.image_ids)
except InsufficientImageCatalogError as error:
raise HTTPException(
422, "At least three different images are required."
) from error
except RegisteredImageUnavailableError as error:
raise HTTPException(
409, "The registered image is unavailable in the current catalog."
) from error
return LoginImagesResponse(image_ids=image_ids)

@router.post("/login", response_model=AuthenticationResponse)
def login(
request: LoginRequest,
service: Annotated[AuthService, Depends(get_auth_service)],
) -> AuthenticationResponse:
try:
identifier = request.email or request.username or ""
user, token, expires_in = service.login(
identifier,
request.image_id,
request.image_width,
request.image_height,
[(point.x, point.y) for point in request.points],
)
except InvalidAuthenticationError as error:
raise HTTPException(401, "Invalid credentials.") from error
except TokenConfigurationError as error:
raise HTTPException(
503,
"Authentication is not configured. Set AUTH_TOKEN_SECRET to at least 32 bytes and restart the API.",
) from error
return make_response(user, token, expires_in)

================================================
FILE: app/api/routes/health.py
================================================
from fastapi import APIRouter

router = APIRouter(tags=["Health"])

@router.get("/health")
def health() -> dict[str, str]:
return {"status": "ok"}

================================================
FILE: app/api/schemas/**init**.py
================================================
[Empty file]

================================================
FILE: app/api/schemas/analysis_request.py
================================================
from typing import Literal

from pydantic import BaseModel, ConfigDict, Field, model_validator

from app.core.config.image_parameters import is_supported_image_size

AnalysisMethod = Literal["delaunay_statistical", "mean_distance_convex_hull"]

class PointRequest(BaseModel):
x: float = Field(..., description="Coordenada X del punto.")
y: float = Field(..., description="Coordenada Y del punto.")

class AnalysisRequest(BaseModel):
model_config = ConfigDict(
json_schema_extra={
"examples": [
{
"points": [
{"x": 100, "y": 100},
{"x": 500, "y": 100},
{"x": 500, "y": 500},
{"x": 100, "y": 500},
{"x": 300, "y": 300},
],
"image_width": 1920,
"image_height": 1080,
"alpha": 0.05,
"method": "delaunay_statistical",
}
]
}
)

    points: list[PointRequest] = Field(
        ...,
        min_length=5,
        max_length=5,
        description="Los cinco puntos de la contraseña Passpoint.",
    )

    image_width: int = Field(
        ...,
        gt=0,
        description="Ancho de la imagen en píxeles.",
    )

    image_height: int = Field(
        ...,
        gt=0,
        description="Alto de la imagen en píxeles.",
    )

    alpha: float = Field(
        default=0.05,
        gt=0,
        lt=1,
        description="Nivel de significación estadística.",
    )

    method: AnalysisMethod | None = Field(
        default=None,
        description="Metodología de análisis a ejecutar (compatibilidad).",
    )

    methods: list[AnalysisMethod] | None = Field(
        default=None,
        description="Metodologías de análisis a ejecutar. Se puede elegir una o varias.",
    )

    @model_validator(mode="after")
    def validate_coordinates(self):
        if not is_supported_image_size(self.image_width, self.image_height):
            raise ValueError(
                f"Unsupported image size: {self.image_width}x{self.image_height}."
            )

        for point in self.points:
            if not 0 <= point.x <= self.image_width:
                raise ValueError(
                    f"Point x={point.x} is outside the image."
                )

            if not 0 <= point.y <= self.image_height:
                raise ValueError(
                    f"Point y={point.y} is outside the image."
                )

        self._validate_unique_points()

        if self.methods is None:
            if self.method is not None:
                self.methods = [self.method]
            else:
                self.methods = ["delaunay_statistical"]

        if self.method is not None and self.method not in self.methods:
            self.methods = [self.method, *self.methods]

        unique_methods: list[AnalysisMethod] = []
        for method_name in self.methods:
            if method_name not in unique_methods:
                unique_methods.append(method_name)
        self.methods = unique_methods

        if not self.methods:
            self.methods = ["delaunay_statistical"]

        return self

    def _validate_unique_points(self) -> None:
        """Validate that all points are unique."""
        point_tuples = [(p.x, p.y) for p in self.points]
        if len(set(point_tuples)) != len(point_tuples):
            duplicates = self._find_duplicate_indices(point_tuples)
            raise ValueError(
                f"Duplicate points found at indices {duplicates}. "
                "All five points must be unique."
            )

    def _find_duplicate_indices(self, points: list[tuple[float, float]]) -> list[tuple[int, int]]:
        """Find indices of duplicate points."""
        duplicates = []
        for i in range(len(points)):
            for j in range(i + 1, len(points)):
                if points[i] == points[j]:
                    duplicates.append((i, j))
        return duplicates

================================================
FILE: app/api/schemas/analysis_response.py
================================================
from pydantic import BaseModel, ConfigDict, Field

class PointResponse(BaseModel):
x: float
y: float

class TriangleResponse(BaseModel):
vertices: list[PointResponse]

class PerimeterTestResponse(BaseModel):
statistic: float | None = None
critical_value: float | None = None
alpha: float
reject_null: bool
applicable: bool = True

class AngleTestResponse(BaseModel):
average_max_angle: float | None = None
statistic: float | None = None
critical_value: float | None = None
alpha: float
reject_null: bool
applicable: bool = True

class PatternDetailResponse(BaseModel):
pattern_id: str
methods: list[str]

class SecurityResponse(BaseModel):
is_weak: bool
level: str
patterns: list[str]
title: str
explanation: str
pattern_details: list[PatternDetailResponse] = Field(default_factory=list)

class AnalysisResponse(BaseModel):
model_config = ConfigDict(
json_schema_extra={
"examples": [
{
"points": [
{"x": 100, "y": 100},
{"x": 500, "y": 100},
{"x": 500, "y": 500},
{"x": 100, "y": 500},
{"x": 300, "y": 300},
],
"triangles": [
{
"vertices": [
{"x": 500, "y": 500},
{"x": 300, "y": 300},
{"x": 500, "y": 100},
]
}
],
"average_perimeter": 965.6854,
"average_max_angle": 90.0,
"perimeter_test": {
"statistic": -2.4114,
"critical_value": 1.96,
"alpha": 0.05,
"reject_null": True,
},
"angle_test": {
"average_max_angle": 90.0,
"statistic": -1.2674,
"critical_value": 1.6449,
"alpha": 0.05,
"reject_null": False,
},
"security": {
"is_weak": True,
"level": "Baja",
"patterns": ["Patrón agrupado"],
"title": "Contraseña no segura",
"explanation": (
"Los puntos presentan características compatibles "
"con un patrón agrupado."
),
},
}
]
}
)

    points: list[PointResponse]
    triangles: list[TriangleResponse]

    average_perimeter: float | None = None
    average_max_angle: float | None = None

    perimeter_test: PerimeterTestResponse
    angle_test: AngleTestResponse
    security: SecurityResponse

================================================
FILE: app/api/schemas/auth.py
================================================
import re
from datetime import datetime
from typing import Literal

from pydantic import BaseModel, ConfigDict, Field, field_validator, model_validator
from app.core.config.image_parameters import is_supported_image_size
from app.application.passpoints.method import (
MAX_TOLERANCE_RADIUS,
MIN_TOLERANCE_RADIUS,
)

_EMAIL_PATTERN = re.compile(
r"[A-Z0-9!#$%&'\*+/=?^_`{|}~-]+(?:\.[A-Z0-9!#$%&'*+/=?^_`{|}~-]+)_"
r"@[A-Z0-9](?:[A-Z0-9-]{0,61}[A-Z0-9])?"
r"(?:\.[A-Z0-9](?:[A-Z0-9-]{0,61}[A-Z0-9])?)_\.[A-Z]{2,63}",
re.IGNORECASE,
)

def \_normalize_email(value: object) -> object:
if isinstance(value, str):
value = value.strip().lower()
if len(value) > 254 or not \_EMAIL_PATTERN.fullmatch(value):
raise ValueError("A valid email address is required.")
return value

class PointInput(BaseModel):
model_config = ConfigDict(extra="forbid")

    x: float = Field(ge=0, allow_inf_nan=False)
    y: float = Field(ge=0, allow_inf_nan=False)

GraphicalPointInput = PointInput

class RegisterRequest(BaseModel):
model_config = ConfigDict(extra="forbid")

    username: str = Field(min_length=3, max_length=100)
    email: str = Field(min_length=5, max_length=254)
    image_id: str = Field(min_length=1, max_length=255)
    image_width: int = Field(gt=0)
    image_height: int = Field(gt=0)
    points: list[PointInput] = Field(min_length=5, max_length=5)
    tolerance_mode: Literal["adaptive", "manual"] = "adaptive"
    tolerance_radius: int | None = Field(
        default=None,
        ge=MIN_TOLERANCE_RADIUS,
        le=MAX_TOLERANCE_RADIUS,
    )
    confirmation_points: list[list[PointInput]] | None = Field(
        default=None, min_length=2, max_length=2
    )
    repetition_count: int | None = Field(default=None, ge=3, le=3)

    @field_validator("username", mode="before")
    @classmethod
    def normalize_username(cls, value: object) -> object:
        if isinstance(value, str):
            value = value.strip().lower()
            if not re.fullmatch(r"[a-z0-9_.-]{3,100}", value):
                raise ValueError("Invalid username format.")
        return value

    @field_validator("email", mode="before")
    @classmethod
    def normalize_email(cls, value: object) -> object:
        return _normalize_email(value)

    @field_validator("image_id")
    @classmethod
    def clean_image_id(cls, value: str) -> str:
        value = value.strip()
        if not value:
            raise ValueError("image_id must not be blank.")
        return value

    @model_validator(mode="after")
    def validate_selection(self) -> "RegisterRequest":
        if not is_supported_image_size(self.image_width, self.image_height):
            raise ValueError("Unsupported image dimensions.")
        if any(p.x > self.image_width or p.y > self.image_height for p in self.points):
            raise ValueError("Points must be inside the image.")
        if len({(p.x, p.y) for p in self.points}) != 5:
            raise ValueError("The five points must be unique.")
        if self.tolerance_mode == "manual" and self.tolerance_radius is None:
            raise ValueError("Manual tolerance requires a radius between 5 and 30.")
        if self.tolerance_mode == "adaptive" and self.tolerance_radius is not None:
            raise ValueError("Adaptive tolerance must not include a manual radius.")
        if self.confirmation_points is None and self.repetition_count is None:
            raise ValueError("Password confirmation is required.")
        if self.confirmation_points is not None:
            if self.repetition_count is not None:
                raise ValueError(
                    "Provide either confirmation_points or repetition_count, not both."
                )
            for confirmation in self.confirmation_points:
                if (
                    len(confirmation) != 5
                    or any(
                        point.x > self.image_width or point.y > self.image_height
                        for point in confirmation
                    )
                    or len({(point.x, point.y) for point in confirmation}) != 5
                ):
                    raise ValueError("Invalid confirmation points.")
        return self

class RegisterRepetitionRequest(BaseModel):
model_config = ConfigDict(extra="forbid")

    points: list[PointInput] = Field(min_length=5, max_length=5)

    @field_validator("points")
    @classmethod
    def unique_points(cls, points: list[PointInput]) -> list[PointInput]:
        if len({(point.x, point.y) for point in points}) != 5:
            raise ValueError("The five points must be unique.")
        return points

class LoginRequest(BaseModel):
model_config = ConfigDict(extra="forbid")

    email: str = Field(min_length=5, max_length=254)
    image_id: str = Field(min_length=1, max_length=255)
    image_width: int = Field(gt=0)
    image_height: int = Field(gt=0)
    points: list[PointInput] = Field(min_length=5, max_length=5)

    @field_validator("email", mode="before")
    @classmethod
    def normalize_email(cls, value: object) -> object:
        return _normalize_email(value)

    @field_validator("image_id")
    @classmethod
    def clean_image_id(cls, value: str) -> str:
        value = value.strip()
        if not value:
            raise ValueError("image_id must not be blank.")
        return value

    @model_validator(mode="after")
    def validate_selection(self) -> "LoginRequest":
        if not is_supported_image_size(self.image_width, self.image_height):
            raise ValueError("Unsupported image dimensions.")
        if any(p.x > self.image_width or p.y > self.image_height for p in self.points):
            raise ValueError("Points must be inside the image.")
        if len({(p.x, p.y) for p in self.points}) != 5:
            raise ValueError("The five points must be unique.")
        return self

class LoginImagesRequest(BaseModel):
model_config = ConfigDict(extra="forbid")

    email: str = Field(min_length=5, max_length=254)
    image_ids: list[str] = Field(min_length=1, max_length=100)

    @field_validator("email", mode="before")
    @classmethod
    def normalize_email(cls, value: object) -> object:
        return _normalize_email(value)

    @field_validator("image_ids")
    @classmethod
    def clean_image_ids(cls, values: list[str]) -> list[str]:
        cleaned = [value.strip() for value in values]
        if any(not value or len(value) > 255 for value in cleaned):
            raise ValueError("Image IDs must be non-blank and at most 255 characters.")
        return cleaned

class UserResponse(BaseModel):
id: str
username: str
email: str

class AuthenticationResponse(BaseModel):
access_token: str
token_type: str = "bearer"
expires_in: int
user: UserResponse

class RegistrationProgressResponse(BaseModel):
registration_id: str
completed: bool
attempt_correct: bool
consecutive_successes: int = Field(ge=0, le=3)
required_successes: int = 3
access_token: str | None = None
expires_in: int | None = None
user: UserResponse | None = None

class LoginImagesResponse(BaseModel):
image_ids: list[str] = Field(min_length=3, max_length=3)

class RepetitionAttemptResponse(BaseModel):
attempt_number: int
is_correct: bool
consecutive_successes: int = Field(ge=0, le=3)
created_at: datetime

class RepetitionHistoryResponse(BaseModel):
has_history: bool
attempts: list[RepetitionAttemptResponse]
total_attempts: int = Field(ge=0)
failures: int = Field(ge=0)
attempts_to_goal: int | None = Field(default=None, ge=1)

================================================
FILE: app/api/schemas/common.py
================================================
from pydantic import BaseModel

class MessageResponse(BaseModel):
message: str

class ErrorResponse(BaseModel):
detail: str

================================================
FILE: app/application/**init**.py
================================================
[Empty file]

================================================
FILE: app/application/analysis/**init**.py
================================================
"""Compatibility layer for the method-specific analysis implementations."""

from app.application.analysis.methods.delaunay_statistical.security import assess_security
from app.application.analysis.methods.delaunay_statistical.service import (
AnalysisResult,
AnalysisService,
)
from app.application.analysis.methods.delaunay_statistical.triangulation import (
TriangulationService,
)

**all** = [
"AnalysisResult",
"AnalysisService",
"TriangulationService",
"assess_security",
]

================================================
FILE: app/application/analysis/registry.py
================================================
from app.application.analysis.methods.delaunay_statistical.service import (
AnalysisService as DelaunayAnalysisService,
)
from app.application.analysis.methods.mean_distance_convex_hull.service import (
AnalysisService as MeanDistanceConvexHullAnalysisService,
)

ANALYSIS_METHODS = {
"delaunay_statistical": DelaunayAnalysisService,
"mean_distance_convex_hull": MeanDistanceConvexHullAnalysisService,
}

class AnalysisMethodRegistry:
"""Registry for selecting an implemented analysis method."""

    @staticmethod
    def available_methods() -> tuple[str, ...]:
        return tuple(ANALYSIS_METHODS.keys())

    @staticmethod
    def get_service(method_name: str):
        service = ANALYSIS_METHODS.get(method_name)
        if service is None:
            raise ValueError(f"Unsupported analysis method: {method_name}")
        return service

================================================
FILE: app/application/analysis/result_mapper.py
================================================
from app.application.analysis.methods.delaunay_statistical.service import AnalysisResult
from app.domain.analysis_result import AnalysisResult as DomainAnalysisResult

def to_domain_result(result: AnalysisResult) -> DomainAnalysisResult:
"""Convierte el resultado del servicio a un modelo de dominio compacto."""
return DomainAnalysisResult(
average_perimeter=result.average_perimeter,
average_max_angle=result.average_max_angle,
perimeter_test=result.perimeter_test,
angle_test=result.angle_test,
method=result.method,
)

================================================
FILE: app/application/analysis/security.py
================================================
from app.application.analysis.methods.delaunay_statistical.security import assess_security

**all** = ["assess_security"]

================================================
FILE: app/application/analysis/service.py
================================================
from app.application.analysis.methods.delaunay_statistical.service import AnalysisResult
from app.application.analysis.methods.mean_distance_convex_hull.service import (
MeanDistanceConvexHullResult,
)
from app.application.analysis.registry import AnalysisMethodRegistry
from app.domain.point import Point

class AnalysisService:
"""Fachada que delega en el método seleccionado."""

    def __init__(self) -> None:
        self._registry = AnalysisMethodRegistry()

    def analyze(
        self,
        points: list[Point],
        image_width: int,
        image_height: int,
        alpha: float = 0.05,
        method: str = "delaunay_statistical",
    ) -> AnalysisResult | MeanDistanceConvexHullResult:
        service_class = self._registry.get_service(method)
        return service_class().analyze(
            points=points,
            image_width=image_width,
            image_height=image_height,
            alpha=alpha,
        )

**all** = ["AnalysisService"]

================================================
FILE: app/application/analysis/triangulation.py
================================================
from app.application.analysis.methods.delaunay_statistical.triangulation import (
TriangulationService,
)

**all** = ["TriangulationService"]

================================================
FILE: app/application/analysis/methods/**init**.py
================================================
"""Method-specific implementations for each research line."""

from app.application.analysis.methods.delaunay_statistical.service import (
AnalysisResult as DelaunayAnalysisResult,
AnalysisService as DelaunayAnalysisService,
)
from app.application.analysis.methods.mean_distance_convex_hull.service import (
MeanDistanceConvexHullResult,
AnalysisService as MeanDistanceConvexHullAnalysisService,
)

**all** = [
"DelaunayAnalysisResult",
"DelaunayAnalysisService",
"MeanDistanceConvexHullAnalysisService",
"MeanDistanceConvexHullResult",
]

================================================
FILE: app/application/analysis/methods/delaunay_statistical/**init**.py
================================================
"""Method A: Delaunay triangulation + statistical assessment."""

from app.application.analysis.methods.delaunay_statistical.security import assess_security
from app.application.analysis.methods.delaunay_statistical.service import (
AnalysisResult,
AnalysisService,
)
from app.application.analysis.methods.delaunay_statistical.triangulation import (
TriangulationService,
)

**all** = [
"AnalysisResult",
"AnalysisService",
"TriangulationService",
"assess_security",
]

================================================
FILE: app/application/analysis/methods/delaunay_statistical/security.py
================================================
import math
from statistics import pstdev

from app.domain.point import Point
from app.domain.security_assessment import PatternDetail, SecurityAssessment
from app.domain.triangle import Triangle
from app.geometry.triangle.angles import triangle_max_angle_degrees
from app.geometry.triangle.perimeter import triangle_perimeter
from app.statistics.angle_test.test import AngleTestResult
from app.statistics.perimeter_test.test import PerimeterTestStatistic

def assess_security(
perimeter_test: PerimeterTestStatistic,
angle_test: AngleTestResult,
points: list[Point],
triangles: tuple[Triangle, ...],
image_width: int,
image_height: int,
) -> SecurityAssessment:
"""Interpreta los tests del método Delaunay y clasifica la seguridad."""

    patterns: list[str] = []
    pattern_details: list[PatternDetail] = []
    angular_pattern = (
        _angular_pattern(points, image_width, image_height)
        if angle_test.applicable and angle_test.reject_null else None
    )
    points_are_grouped = (
        perimeter_test.reject_null
        and _points_are_grouped(points, image_width, image_height)
    )

    if perimeter_test.reject_null:
        if points_are_grouped:
            patterns.append("Patrón agrupado")
            pattern_details.append(
                PatternDetail("clustered", ("delaunay_statistical",))
            )
        if not points_are_grouped and _triangles_are_regular(triangles):
            patterns.append("Patrón regular")
            pattern_details.append(
                PatternDetail("regular", ("delaunay_statistical",))
            )

    if angular_pattern is not None:
        patterns.append(angular_pattern)
        pattern_details.append(
            PatternDetail(_pattern_id(angular_pattern), ("delaunay_statistical",))
        )

    if not patterns:
        return SecurityAssessment(
            is_weak=False,
            level="Alta",
            patterns=[],
            title="Contraseña sin patrón débil detectado",
            explanation=(
                "No se detectó un patrón geométrico no aleatorio con los "
                "criterios utilizados por el análisis."
            ),
            pattern_details=[],
        )

    pattern_text = ", ".join(patterns)
    level = "Baja" if len(patterns) > 1 or "Patrón agrupado" in patterns else "Media"
    evidence = []

    if perimeter_test.reject_null:
        evidence.append(
            "el test de perímetros rechazó H0 "
            f"(Z={perimeter_test.statistic:.2f})"
        )

    if angle_test.applicable and angle_test.reject_null:
        evidence.append(
            "el test de ángulos rechazó H0 "
            f"(Z={angle_test.statistic:.2f})"
        )

    return SecurityAssessment(
        is_weak=True,
        level=level,
        patterns=patterns,
        title="Contraseña no segura",
        explanation=(
            "Los puntos seleccionados presentan características compatibles "
            f"con {pattern_text}. La decisión se basa en que "
            f"{_join_evidence(evidence)}."
        ),
        pattern_details=pattern_details,
    )

def \_pattern_id(pattern: str) -> str:
return {
"Patrón agrupado": "clustered",
"Patrón regular": "regular",
"Patrón Line": "linear",
"Patrón Diag": "diagonal",
"Patrón angular": "angular",
}.get(pattern, "unknown")

def \_join_evidence(evidence: list[str]) -> str:
if len(evidence) == 1:
return evidence[0]
return " y ".join(evidence)

def \_triangles_are_regular(triangles: tuple[Triangle, ...]) -> bool:
perimeters = [triangle_perimeter(triangle) for triangle in triangles]
maximum_angles = [triangle_max_angle_degrees(triangle) for triangle in triangles]

    if not perimeters or not maximum_angles:
        return False

    average_perimeter = sum(perimeters) / len(perimeters)
    average_angle = sum(maximum_angles) / len(maximum_angles)

    if average_perimeter <= 0 or average_angle <= 0:
        return False

    perimeter_variation = pstdev(perimeters) / average_perimeter
    angle_variation = pstdev(maximum_angles) / average_angle

    return perimeter_variation <= 0.1 and angle_variation <= 0.1

def \_points_are_grouped(
points: list[Point],
image_width: int,
image_height: int,
) -> bool:
maximum_distance = max(
math.hypot(first.x - second.x, first.y - second.y)
for index, first in enumerate(points)
for second in points[index + 1 :]
)
grouping_distance = min(image_width, image_height) \* 0.25

    return maximum_distance <= grouping_distance

def \_angular*pattern(
points: list[Point],
image_width: int,
image_height: int,
) -> str:
center_x = sum(point.x for point in points) / len(points)
center_y = sum(point.y for point in points) / len(points)
covariance_xx = sum((point.x - center_x) ** 2 for point in points)
covariance_yy = sum((point.y - center_y) ** 2 for point in points)
covariance_xy = sum((point.x - center_x) * (point.y - center*y) for point in points)
principal_angle = 0.5 * math.atan2(
2 _ covariance_xy,
covariance_xx - covariance_yy,
)
direction_x = math.cos(principal_angle)
direction_y = math.sin(principal_angle)
projections = [
(point.x - center_x) _ direction_x + (point.y - center_y) \* direction_y
for point in points
]
minimum_projection = min(projections)
maximum_projection = max(projections)
span = maximum_projection - minimum_projection

    if span <= 0:
        return "Patrón angular"

    perpendicular_rms = math.sqrt(
        sum(
            (
                -(point.x - center_x) * direction_y
                + (point.y - center_y) * direction_x
            ) ** 2
            for point in points
        )
        / len(points)
    )
    linearity_tolerance = min(image_width, image_height) * 0.1

    if perpendicular_rms <= linearity_tolerance:
        first = points[projections.index(minimum_projection)]
        second = points[projections.index(maximum_projection)]
        axis_angle = math.degrees(
            math.atan2(
                abs(second.y - first.y),
                abs(second.x - first.x),
            )
        )
        slope_direction = (second.y - first.y) * (second.x - first.x)

        if axis_angle <= 15 or axis_angle >= 75:
            return "Patrón Line"
        if slope_direction > 0:
            return "Patrón Line"
        return "Patrón Diag"

    return "Patrón angular"

================================================
FILE: app/application/analysis/methods/delaunay_statistical/service.py
================================================
from dataclasses import dataclass

from app.application.analysis.methods.delaunay_statistical.security import assess_security
from app.application.analysis.methods.delaunay_statistical.triangulation import (
TriangulationService,
)
from app.domain.point import Point
from app.domain.security_assessment import SecurityAssessment
from app.domain.triangulation import Triangulation
from app.geometry.triangle.angles import average_max_delaunay_angle
from app.geometry.triangle.perimeter import average_delaunay_perimeter
from app.statistics.angle_test.test import AngleTestResult, run_test as run_angle_test
from app.statistics.perimeter_test.test import (
PerimeterTestStatistic,
run_test as run_perimeter_test,
)

@dataclass(frozen=True, slots=True)
class AnalysisResult:
"""Resultado completo del análisis de la línea Delaunay + estadística."""

    triangulation: Triangulation
    average_perimeter: float
    average_max_angle: float
    perimeter_test: PerimeterTestStatistic
    angle_test: AngleTestResult
    security: SecurityAssessment
    method: str = "delaunay_statistical"

class AnalysisService:
"""Orquesta el análisis del método Delaunay estadístico."""

    def __init__(
        self,
        triangulation_service: TriangulationService | None = None,
    ) -> None:
        self._triangulation_service = (
            triangulation_service or TriangulationService()
        )

    def analyze(
        self,
        points: list[Point],
        image_width: int,
        image_height: int,
        alpha: float = 0.05,
    ) -> AnalysisResult:
        triangulation = self._triangulation_service.execute(points)
        triangles = triangulation.triangles

        average_perimeter = average_delaunay_perimeter(triangles)
        average_max_angle = average_max_delaunay_angle(triangles)

        perimeter_test = run_perimeter_test(
            average_perimeter=average_perimeter,
            image_width=image_width,
            image_height=image_height,
            alpha=alpha,
        )

        angle_test = run_angle_test(
            average_max_angle=average_max_angle,
            alpha=alpha,
            image_width=image_width,
            image_height=image_height,
        )

        security = assess_security(
            perimeter_test=perimeter_test,
            angle_test=angle_test,
            points=points,
            triangles=triangles,
            image_width=image_width,
            image_height=image_height,
        )

        return AnalysisResult(
            triangulation=triangulation,
            average_perimeter=average_perimeter,
            average_max_angle=average_max_angle,
            perimeter_test=perimeter_test,
            angle_test=angle_test,
            security=security,
            method="delaunay_statistical",
        )

================================================
FILE: app/application/analysis/methods/delaunay_statistical/triangulation.py
================================================
from app.domain.point import Point
from app.domain.triangulation import Triangulation
from app.geometry.delaunay.triangulator import triangulate

class TriangulationService:
"""Construye la triangulación de Delaunay del método A."""

    def execute(self, points: list[Point]) -> Triangulation:
        return triangulate(points)

================================================
FILE: app/application/analysis/methods/mean_distance_convex_hull/README.md
================================================

# Tests DM, PEC y AEC

Implementación de los contrastes descritos por Herrera para contraseñas PassPoint
formadas por exactamente cinco puntos.

- **DM**: media de las diez distancias euclidianas por pares. Referencia normal:
  800x480 -> N(339, 71); 1366x768 -> N(568, 120); 1920x1080 -> N(798, 168).
  Contraste bilateral; cola izquierda asociada a agrupamiento y derecha a regularidad.
- **PEC**: perímetro de la envolvente convexa, transformación Johnson SB y contraste
  bilateral. Los parámetros publicados se limitan a 1920x1080. La cola izquierda se
  utiliza para detectar agrupamiento. Fuera del dominio Johnson SB, PEC no es evaluable.
- **AEC**: área de la envolvente convexa, distribución Weibull (forma 2.2478,
  escala 500760) y contraste bilateral por percentiles. Los parámetros publicados
  se limitan a 1920x1080; se utiliza la cola derecha para detectar regularidad.

La tesis reporta resultados experimentales no significativos para PEC en la detección
regular y AEC en la detección agrupada. Por eso estas colas no se utilizan para
clasificar patrones en esta implementación. No detectar un patrón no demuestra
aleatoriedad: significa que no se rechazó la hipótesis nula con los contrastes
aplicables.

### Interpretación estadística y límites de evidencia

Los contrastes PEC y AEC se definen formalmente con regiones críticas bilaterales.
Sin embargo, Herrera informa que la detección de regularidad mediante PEC y la
detección de agrupamiento mediante AEC no resultaron significativas en sus
experimentos. Por ello, el sistema solo atribuye patrón agrupado a la cola izquierda
de PEC y patrón regular a la cola derecha de AEC. Una observación puede caer en
la otra cola y rechazar formalmente H0 sin que el sistema le asigne un patrón
respaldado. Ese caso debe interpretarse como rechazo sin clasificación validada,
no como ausencia de rechazo ni como evidencia de aleatoriedad.

La fuente calibra PEC y AEC para 1920 × 1080. No se extrapolan esos parámetros
a otras resoluciones.

**Alcance de clasificación:** esta implementación no clasifica el patrón lineal (Line). DM, PEC y AEC se emplean únicamente para las categorías agrupado y regular en las regiones con respaldo experimental descrito arriba. No se debe interpretar la ausencia de detección como aleatoriedad.

================================================
FILE: app/application/analysis/methods/mean_distance_convex_hull/**init**.py
================================================
from app.application.analysis.methods.mean_distance_convex_hull.service import (
AnalysisService,
MeanDistanceConvexHullResult,
)

**all** = ["AnalysisService", "MeanDistanceConvexHullResult"]

================================================
FILE: app/application/analysis/methods/mean_distance_convex_hull/convex_hull.py
================================================
from **future** import annotations

from math import hypot

def \_cross(o: tuple[float, float], a: tuple[float, float], b: tuple[float, float]) -> float:
return (a[0] - o[0]) _ (b[1] - o[1]) - (a[1] - o[1]) _ (b[0] - o[0])

def convex_hull(points: list[tuple[float, float]]) -> list[tuple[float, float]]:
if len(points) <= 1:
return list(points)

    ordered = sorted(set(points))
    if len(ordered) <= 1:
        return ordered

    lower: list[tuple[float, float]] = []
    for point in ordered:
        while len(lower) >= 2 and _cross(lower[-2], lower[-1], point) <= 0:
            lower.pop()
        lower.append(point)

    upper: list[tuple[float, float]] = []
    for point in reversed(ordered):
        while len(upper) >= 2 and _cross(upper[-2], upper[-1], point) <= 0:
            upper.pop()
        upper.append(point)

    hull = lower[:-1] + upper[:-1]
    return hull

def hull_perimeter(points: list[tuple[float, float]]) -> float:
hull = convex_hull(points)
if len(hull) < 2:
return 0.0

    total = 0.0
    for index in range(len(hull)):
        current = hull[index]
        next_point = hull[(index + 1) % len(hull)]
        total += hypot(current[0] - next_point[0], current[1] - next_point[1])
    return total

def hull_area(points: list[tuple[float, float]]) -> float:
hull = convex_hull(points)
if len(hull) < 3:
return 0.0

    total = 0.0
    for index in range(len(hull)):
        current = hull[index]
        next_point = hull[(index + 1) % len(hull)]
        total += current[0] * next_point[1] - current[1] * next_point[0]
    return abs(total) / 2.0

================================================
FILE: app/application/analysis/methods/mean_distance_convex_hull/distances.py
================================================
from **future** import annotations

from math import hypot

def mean_distance(points: list[tuple[float, float]]) -> float:
if len(points) < 2:
return 0.0

    distances: list[float] = []
    for index, point in enumerate(points):
        for other in points[index + 1 :]:
            distances.append(hypot(point[0] - other[0], point[1] - other[1]))

    if not distances:
        return 0.0
    return sum(distances) / len(distances)

================================================
FILE: app/application/analysis/methods/mean_distance_convex_hull/pattern_detector.py
================================================
from **future** import annotations

from dataclasses import dataclass, field
from itertools import combinations
from math import hypot

from app.application.analysis.methods.mean_distance_convex_hull.convex_hull import (
hull_area, hull_perimeter,
)
from app.statistics.mean_distance_convex_hull.tests import run_aec, run_dm, run_pec

AGRUPADO = "agrupado"
REGULAR = "regular"
NO_DETECTADO = "sin_patron_detectado"

@dataclass(frozen=True, slots=True)
class ResultadoPrueba:
test: str
patron: str
estadigrafo: float
rechazo_h0: bool

@dataclass(frozen=True, slots=True)
class Evaluacion:
patrones: list[str]
aceptada: bool
mensaje: str
resultados: dict[str, ResultadoPrueba] = field(default_factory=dict)

def mean_distance(points: list[tuple[float, float]]) -> float:
pairs = [hypot(a[0] - b[0], a[1] - b[1]) for a, b in combinations(points, 2)]
return sum(pairs) / len(pairs) if pairs else 0.0

def evaluate_password(
points: list[tuple[float, float]], image_width: int, image_height: int,
alpha: float = 0.05,
) -> Evaluacion:
if len(points) != 5:
raise ValueError("Los contrastes DM/PEC/AEC requieren exactamente cinco puntos.")
if len(set(points)) != 5:
raise ValueError("Los cinco puntos deben ser distintos.")

    dm = run_dm(mean_distance(points), image_width, image_height, alpha)
    patterns: list[str] = []
    if dm.detected_pattern:
        patterns.append(dm.detected_pattern)

    results = {"DM": ResultadoPrueba("DM", dm.detected_pattern or NO_DETECTADO, dm.statistic, dm.reject_null)}
    # PEC y AEC solo tienen parámetros publicados para 1920x1080.
    if (image_width, image_height) == (1920, 1080):
        # El dominio Johnson SB es estricto. Una observación fuera de él no
        # es clasificable con PEC; se omite ese test en vez de provocar HTTP 500.
        try:
            pec = run_pec(hull_perimeter(points), image_width, image_height, alpha)
        except ValueError as exc:
            if "dominio" not in str(exc):
                raise
        else:
            if pec.detected_pattern == AGRUPADO and AGRUPADO not in patterns:
                patterns.append(AGRUPADO)
            results["PEC"] = ResultadoPrueba("PEC", pec.detected_pattern or NO_DETECTADO, pec.statistic, pec.reject_null)
        aec = run_aec(hull_area(points), image_width, image_height, alpha)
        if aec.detected_pattern == REGULAR and REGULAR not in patterns:
            patterns.append(REGULAR)
        results["AEC"] = ResultadoPrueba("AEC", aec.detected_pattern or NO_DETECTADO, aec.statistic, aec.reject_null)

    accepted = not patterns
    unclassified_rejections = [
        name for name, result in results.items()
        if result.rechazo_h0 and result.patron == NO_DETECTADO
    ]
    if patterns:
        message = (
            "Se detectaron indicios estadísticos compatibles con: "
            + ", ".join(patterns) + "."
        )
    else:
        message = (
            "No se identificó un patrón agrupado o regular en las regiones críticas "
            "cuya capacidad de detección fue respaldada experimentalmente. "
            "Esta versión no clasifica patrones lineales (Line) mediante DM/PEC/AEC. "
            "La ausencia de detección no demuestra que la selección sea aleatoria."
        )
    if unclassified_rejections:
        message += (
            " Se rechazó H0 en una región sin clasificación respaldada "
            "experimentalmente para: " + ", ".join(unclassified_rejections) + "."
        )
    return Evaluacion(patterns, accepted, message, results)

================================================
FILE: app/application/analysis/methods/mean_distance_convex_hull/service.py
================================================
from dataclasses import dataclass

from app.application.analysis.methods.mean_distance_convex_hull.pattern_detector import (
AGRUPADO,
REGULAR,
evaluate_password,
)
from app.domain.point import Point
from app.domain.security_assessment import PatternDetail, SecurityAssessment

@dataclass(frozen=True, slots=True)
class MeanDistanceConvexHullResult:
security: SecurityAssessment
method: str = "mean_distance_convex_hull"

class AnalysisService:
"""Analyze point distribution with pairwise distances and convex-hull metrics."""

    def analyze(
        self,
        points: list[Point],
        image_width: int,
        image_height: int,
        alpha: float = 0.05,
    ) -> MeanDistanceConvexHullResult:
        evaluation = evaluate_password(
            [(point.x, point.y) for point in points],
            image_width,
            image_height,
            alpha,
        )
        pattern_details = [
            PatternDetail(
                pattern_id={
                    AGRUPADO: "clustered",
                    REGULAR: "regular",
                }[pattern],
                methods=("mean_distance_convex_hull",),
            )
            for pattern in evaluation.patrones
        ]
        is_weak = not evaluation.aceptada
        security = SecurityAssessment(
            is_weak=is_weak,
            level=(
                "Baja"
                if is_weak and (AGRUPADO in evaluation.patrones or len(evaluation.patrones) > 1)
                else "Media"
                if is_weak
                else "Alta"
            ),
            patterns=[
                {
                    AGRUPADO: "Patrón agrupado",
                    REGULAR: "Patrón regular",
                }[pattern]
                for pattern in evaluation.patrones
            ],
            title="Contraseña no segura" if is_weak else "Contraseña sin patrón débil detectado",
            explanation=evaluation.mensaje,
            pattern_details=pattern_details,
        )
        return MeanDistanceConvexHullResult(
            security=security,
            method="mean_distance_convex_hull",
        )

**all** = ["AnalysisService", "MeanDistanceConvexHullResult"]

================================================
FILE: app/application/auth/**init**.py
================================================
"""Registration and account authentication use cases."""

================================================
FILE: app/application/auth/credential_security.py
================================================
from argon2 import PasswordHasher, Type
from argon2.exceptions import InvalidHashError, VerificationError

\_hasher = PasswordHasher(
time_cost=2,
memory_cost=19_456,
parallelism=1,
hash_len=32,
salt_len=16,
type=Type.ID,
)

def hash_secret(secret: str) -> str:
return \_hasher.hash(secret)

def verify_secret(secret: str, verifier: str) -> bool:
try:
return \_hasher.verify(verifier, secret)
except (InvalidHashError, VerificationError):
return False

================================================
FILE: app/application/auth/image_selection.py
================================================
from random import Random, SystemRandom

class InsufficientImageCatalogError(ValueError):
pass

class RegisteredImageUnavailableError(ValueError):
pass

def select_login_images(
catalog_image_ids: list[str],
registered_image_id: str | None = None,
rng: Random | None = None,
) -> list[str]:
unique_image_ids = list(dict.fromkeys(catalog_image_ids))
if len(unique_image_ids) < 3:
raise InsufficientImageCatalogError(
"At least three different images are required."
)

    chooser = rng or SystemRandom()
    if registered_image_id is None:
        return chooser.sample(unique_image_ids, 3)
    if registered_image_id not in unique_image_ids:
        raise RegisteredImageUnavailableError(
            "The registered image is not in the current image catalog."
        )

    distractors = chooser.sample(
        [image_id for image_id in unique_image_ids if image_id != registered_image_id],
        2,
    )
    options = [*distractors, registered_image_id]
    chooser.shuffle(options)
    return options

================================================
FILE: app/application/auth/service.py
================================================
from dataclasses import dataclass
from uuid import UUID, uuid4

from sqlalchemy import or\_, select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from app.application.analysis.service import AnalysisService as PatternAnalysisService
from app.application.auth.image_selection import select_login_images
from app.application.auth.tokens import (
ACCESS_TOKEN_TTL_SECONDS,
TokenConfigurationError,
create_access_token,
)
from app.application.passpoints.method import (
DEFAULT_TOLERANCE_RADIUS,
MAX_TOLERANCE_RADIUS,
MIN_TOLERANCE_RADIUS,
Passpoints,
)
from app.core.config.settings import settings
from app.domain.point import Point
from app.infrastructure.database.models.graphical_password import GraphicalPassword
from app.infrastructure.database.models.registration import (
RegistrationAttempt,
RegistrationDraft,
)
from app.infrastructure.database.models.user import User
from app.infrastructure.database.repositories.graphical_password_repository import (
GraphicalPasswordRepository,
)
from app.infrastructure.database.repositories.user_repository import UserRepository

class DuplicateAccountError(ValueError):
pass

class InvalidSelectionError(ValueError):
pass

class InvalidAuthenticationError(ValueError):
pass

class InvalidRegistrationError(ValueError):
pass

@dataclass(frozen=True)
class RegistrationProgress:
registration_id: UUID
consecutive_successes: int
attempt_correct: bool
user: User | None = None
token: str | None = None

class AuthService:
def **init**(self, session: Session, token_secret: str | None = None) -> None:
self.\_session = session
self.\_users = UserRepository(session)
self.\_credentials = GraphicalPasswordRepository(session)
self.\_token_secret = settings.auth_token_secret if token_secret is None else token_secret

    @staticmethod
    def _registration_tolerance(
        tolerance_mode: str, tolerance_radius: int | None
    ) -> int:
        if tolerance_mode == "adaptive":
            if tolerance_radius is not None:
                raise InvalidSelectionError(
                    "Adaptive tolerance must not include a manual radius."
                )
            return DEFAULT_TOLERANCE_RADIUS
        if tolerance_mode != "manual":
            raise InvalidSelectionError("Unknown tolerance mode.")
        if (
            not isinstance(tolerance_radius, int)
            or isinstance(tolerance_radius, bool)
        ):
            raise InvalidSelectionError(
                "Manual tolerance must be between 5 and 30 pixels."
            )
        if not MIN_TOLERANCE_RADIUS <= tolerance_radius <= MAX_TOLERANCE_RADIUS:
            raise InvalidSelectionError(
                "Manual tolerance must be between 5 and 30 pixels."
            )
        return tolerance_radius

    def start_registration(
        self,
        username: str,
        email: str,
        image_id: str,
        image_width: int,
        image_height: int,
        points: list[tuple[float, float]],
        tolerance_mode: str = "adaptive",
        tolerance_radius: int | None = None,
    ) -> RegistrationProgress:
        pending_draft = self._session.scalar(
            select(RegistrationDraft.id).where(
                RegistrationDraft.is_completed.is_(False),
                or_(
                    RegistrationDraft.username == username,
                    RegistrationDraft.email == email,
                ),
            )
        )
        if (
            self._users.get_by_username(username)
            or self._users.get_by_email(email)
            or pending_draft is not None
        ):
            raise DuplicateAccountError
        if len(self._token_secret.encode("utf-8")) < 32:
            raise TokenConfigurationError(
                "AUTH_TOKEN_SECRET must contain at least 32 bytes."
            )
        initial_tolerance_radius = self._registration_tolerance(
            tolerance_mode, tolerance_radius
        )
        try:
            verifier = Passpoints.create_credential(
                image_id,
                image_width,
                image_height,
                points,
                initial_tolerance_radius,
            )
            encrypted_points = Passpoints.encrypt_points(
                image_id,
                image_width,
                image_height,
                points,
                self._token_secret,
                initial_tolerance_radius,
            )
        except InvalidSelectionError:
            raise
        except ValueError as error:
            raise InvalidSelectionError(str(error)) from error

        self._validate_password_strength(image_width, image_height, points)
        draft = RegistrationDraft(
            username=username,
            email=email,
            image_id=image_id,
            image_width=image_width,
            image_height=image_height,
            verifier=verifier,
            tolerance_radius=initial_tolerance_radius,
            tolerance_mode=tolerance_mode,
            encrypted_points=encrypted_points,
            consecutive_successes=1,
            attempt_count=1,
        )
        try:
            self._session.add(draft)
            self._session.flush()
            self._session.add(
                RegistrationAttempt(
                    registration_id=draft.id,
                    attempt_number=1,
                    is_correct=True,
                    consecutive_successes=1,
                )
            )
            self._session.commit()
        except IntegrityError as error:
            self._session.rollback()
            raise DuplicateAccountError from error
        except BaseException:
            self._session.rollback()
            raise
        return RegistrationProgress(draft.id, 1, True)

    def register_immediately(
        self,
        username: str,
        email: str,
        image_id: str,
        image_width: int,
        image_height: int,
        points: list[tuple[float, float]],
        confirmation_points: list[list[tuple[float, float]]],
        tolerance_mode: str = "adaptive",
        tolerance_radius: int | None = None,
    ) -> RegistrationProgress:
        pending_draft = self._session.scalar(
            select(RegistrationDraft.id).where(
                RegistrationDraft.is_completed.is_(False),
                or_(
                    RegistrationDraft.username == username,
                    RegistrationDraft.email == email,
                ),
            )
        )
        if (
            self._users.get_by_username(username)
            or self._users.get_by_email(email)
            or pending_draft is not None
        ):
            raise DuplicateAccountError
        if len(self._token_secret.encode("utf-8")) < 32:
            raise TokenConfigurationError(
                "AUTH_TOKEN_SECRET must contain at least 32 bytes."
            )
        initial_tolerance_radius = self._registration_tolerance(
            tolerance_mode, tolerance_radius
        )
        try:
            starting_verifier = Passpoints.create_credential(
                image_id,
                image_width,
                image_height,
                points,
                initial_tolerance_radius,
            )
            starting_encrypted_points = Passpoints.encrypt_points(
                image_id,
                image_width,
                image_height,
                points,
                self._token_secret,
                initial_tolerance_radius,
            )
            max_deviation = 0.0
            final_tolerance_radius = initial_tolerance_radius
            for confirmation in confirmation_points:
                measured = Passpoints.measure_repetition_deviations(
                    image_id,
                    image_width,
                    image_height,
                    confirmation,
                    starting_verifier,
                    starting_encrypted_points,
                    initial_tolerance_radius,
                    self._token_secret,
                )
                if measured is None:
                    raise InvalidSelectionError(
                        "The graphical password must be repeated consistently two more times."
                    )
                reference_points, deviations = measured
                max_safe_radius = Passpoints.max_safe_tolerance_radius(
                    reference_points
                )
                max_allowed_deviation = (
                    initial_tolerance_radius
                    if tolerance_mode == "manual"
                    else max_safe_radius
                )
                if any(
                    deviation > max_allowed_deviation for deviation in deviations
                ):
                    raise InvalidSelectionError(
                        "The graphical password must be repeated consistently two more times."
                    )
                max_deviation = max(max_deviation, max(deviations))
            if tolerance_mode == "adaptive":
                final_tolerance_radius = Passpoints.estimate_tolerance_radius(
                    max_deviation, points
                )
            verifier = Passpoints.create_credential(
                image_id,
                image_width,
                image_height,
                points,
                final_tolerance_radius,
            )
            encrypted_points = Passpoints.encrypt_points(
                image_id,
                image_width,
                image_height,
                points,
                self._token_secret,
                final_tolerance_radius,
            )
        except InvalidSelectionError:
            raise
        except ValueError as error:
            raise InvalidSelectionError(str(error)) from error

        self._validate_password_strength(image_width, image_height, points)
        user = User(
            username=username,
            email=email,
            password_hash=verifier,
            graphical_password_repetition_count=2,
            graphical_password_verified=True,
        )
        self._session.add(
            GraphicalPassword(
                user=user,
                image_id=image_id,
                verifier=verifier,
                encrypted_points=encrypted_points,
                tolerance_radius=final_tolerance_radius,
                tolerance_mode=tolerance_mode,
            )
        )
        try:
            self._session.flush()
            token = create_access_token(user.id, user.username, self._token_secret)
            self._session.commit()
        except IntegrityError as error:
            self._session.rollback()
            raise DuplicateAccountError from error
        except BaseException:
            self._session.rollback()
            raise
        return RegistrationProgress(user.id, 3, True, user, token)

    @staticmethod
    def _validate_password_strength(
        image_width: int,
        image_height: int,
        points: list[tuple[float, float]],
    ) -> None:
        analysis = PatternAnalysisService()
        domain_points = [Point(x=x, y=y) for x, y in points]
        result = analysis.analyze(
            points=domain_points,
            image_width=image_width,
            image_height=image_height,
            method="delaunay_statistical",
        )
        if result.security.is_weak:
            raise InvalidSelectionError(
                "Weak graphical-password patterns are not allowed."
            )

    def register_repetition(
        self, registration_id: UUID, points: list[tuple[float, float]]
    ) -> RegistrationProgress:
        draft = self._session.get(RegistrationDraft, registration_id)
        if draft is None or draft.is_completed or draft.verifier is None:
            raise InvalidRegistrationError

        measured = Passpoints.measure_repetition_deviations(
            draft.image_id,
            draft.image_width,
            draft.image_height,
            points,
            draft.verifier,
            draft.encrypted_points,
            draft.tolerance_radius,
            self._token_secret,
        )
        reference_points, deviations = measured if measured is not None else ([], [])
        max_safe_radius = (
            Passpoints.max_safe_tolerance_radius(reference_points)
            if reference_points
            else 0
        )
        max_allowed_deviation = (
            draft.tolerance_radius
            if draft.tolerance_mode == "manual"
            else max_safe_radius
        )
        is_correct = bool(deviations) and all(
            deviation <= max_allowed_deviation for deviation in deviations
        )
        draft.consecutive_successes = (
            draft.consecutive_successes + 1 if is_correct else 0
        )
        if is_correct:
            draft.max_successful_deviation = max(
                draft.max_successful_deviation,
                max(deviations),
            )
        else:
            draft.max_successful_deviation = 0
        draft.attempt_count += 1
        self._session.add(
            RegistrationAttempt(
                registration_id=draft.id,
                attempt_number=draft.attempt_count,
                is_correct=is_correct,
                consecutive_successes=draft.consecutive_successes,
            )
        )

        user = None
        token = None
        if draft.consecutive_successes == 3:
            if (
                self._users.get_by_username(draft.username)
                or self._users.get_by_email(draft.email)
            ):
                self._session.rollback()
                raise DuplicateAccountError
            tolerance_radius = (
                Passpoints.estimate_tolerance_radius(
                    draft.max_successful_deviation,
                    reference_points,
                )
                if draft.tolerance_mode == "adaptive"
                else draft.tolerance_radius
            )
            verifier = Passpoints.create_credential(
                draft.image_id,
                draft.image_width,
                draft.image_height,
                reference_points,
                tolerance_radius,
            )
            encrypted_points = Passpoints.encrypt_points(
                draft.image_id,
                draft.image_width,
                draft.image_height,
                reference_points,
                self._token_secret,
                tolerance_radius,
            )
            user = User(
                username=draft.username,
                email=draft.email,
                password_hash=verifier,
                graphical_password_repetition_count=draft.consecutive_successes - 1,
                graphical_password_verified=True,
            )
            self._session.add(
                GraphicalPassword(
                    user=user,
                    image_id=draft.image_id,
                    verifier=verifier,
                    encrypted_points=encrypted_points,
                    tolerance_radius=tolerance_radius,
                    tolerance_mode=draft.tolerance_mode,
                )
            )
            draft.is_completed = True
            draft.verifier = None
            try:
                self._session.flush()
                draft.user_id = user.id
                token = create_access_token(user.id, user.username, self._token_secret)
                self._session.commit()
            except IntegrityError as error:
                self._session.rollback()
                raise DuplicateAccountError from error
            except BaseException:
                self._session.rollback()
                raise
        else:
            self._session.commit()

        return RegistrationProgress(
            draft.id,
            draft.consecutive_successes,
            is_correct,
            user,
            token,
        )

    def cancel_registration(self, registration_id: UUID) -> None:
        draft = self._session.get(RegistrationDraft, registration_id)
        if draft is not None and not draft.is_completed:
            self._session.delete(draft)
            self._session.commit()

    def get_repetition_history(
        self, user_id: UUID
    ) -> list[RegistrationAttempt] | None:
        registration_id = self._session.scalar(
            select(RegistrationDraft.id)
            .where(
                RegistrationDraft.user_id == user_id,
                RegistrationDraft.is_completed.is_(True),
            )
            .order_by(RegistrationDraft.created_at.desc())
            .limit(1)
        )
        if registration_id is None:
            return None
        return list(
            self._session.scalars(
                select(RegistrationAttempt)
                .where(RegistrationAttempt.registration_id == registration_id)
                .order_by(RegistrationAttempt.attempt_number)
            )
        )

    def login_image_options(
        self, email: str, catalog_image_ids: list[str]
    ) -> list[str]:
        user = self._users.get_by_email(email)
        registered_image_id = None
        if user is not None and user.is_active:
            credentials = self._credentials.list_by_user(user.id)
            active_credential = next(
                (credential for credential in credentials if credential.is_active),
                None,
            )
            if active_credential is not None:
                registered_image_id = active_credential.image_id
        return select_login_images(catalog_image_ids, registered_image_id)

    def login(
        self,
        email: str,
        image_id: str,
        image_width: int,
        image_height: int,
        points: list[tuple[float, float]],
    ) -> tuple[User, str, int]:
        user = self._users.get_by_email(email)
        if user is None or not user.is_active:
            raise InvalidAuthenticationError
        credentials = self._credentials.list_active_by_user_and_image(user.id, image_id)
        if len(self._token_secret.encode("utf-8")) < 32:
            raise TokenConfigurationError(
                "AUTH_TOKEN_SECRET must contain at least 32 bytes."
            )
        matching_credential = next(
            (
                credential
                for credential in credentials
                if Passpoints.verify_credential(
                    image_id,
                    image_width,
                    image_height,
                    points,
                    credential.verifier,
                    credential.encrypted_points,
                    credential.tolerance_radius,
                    self._token_secret,
                )
            ),
            None,
        )
        if matching_credential is None:
            raise InvalidAuthenticationError
        if user.password_hash is None:
            user.password_hash = matching_credential.verifier
            self._session.commit()
        token = create_access_token(user.id, user.username, self._token_secret)
        return user, token, ACCESS_TOKEN_TTL_SECONDS

================================================
FILE: app/application/auth/tokens.py
================================================
from datetime import datetime, timedelta, timezone
from uuid import UUID

import jwt

ACCESS_TOKEN_TTL_SECONDS = 1800

class TokenConfigurationError(RuntimeError):
pass

def create_access_token(user_id: UUID, username: str, secret: str) -> str:
if len(secret.encode("utf-8")) < 32:
raise TokenConfigurationError("AUTH_TOKEN_SECRET must contain at least 32 bytes.")
now = datetime.now(timezone.utc)
return jwt.encode(
{
"sub": str(user_id),
"username": username,
"iat": now,
"exp": now + timedelta(seconds=ACCESS_TOKEN_TTL_SECONDS),
},
secret,
algorithm="HS256",
)

================================================
FILE: app/application/passpoints/**init**.py
================================================
"""Passpoints graphical credential method."""

================================================
FILE: app/application/passpoints/method.py
================================================
import base64
import hashlib
import json
import math
from collections.abc import Sequence

from cryptography.fernet import Fernet, InvalidToken

from app.application.auth.credential_security import hash_secret, verify_secret

MIN_TOLERANCE_RADIUS = 5
MAX_TOLERANCE_RADIUS = 30
DEFAULT_TOLERANCE_RADIUS = 10
\_ENCRYPTION_KEY_CONTEXT = b"Passpoints coordinate encryption v1\0"

class Passpoints:
@classmethod
def create_credential(
cls,
image_id: str,
image_width: int,
image_height: int,
points: Sequence[tuple[float, float]],
tolerance_radius: int = DEFAULT_TOLERANCE_RADIUS,
) -> str:
cls.\_validate_points(
image_id, image_width, image_height, points, tolerance_radius
)
return hash_secret(
cls.\_canonical_representation(
image_id,
image_width,
image_height,
points,
tolerance_radius,
)
)

    @classmethod
    def encrypt_points(
        cls,
        image_id: str,
        image_width: int,
        image_height: int,
        points: Sequence[tuple[float, float]],
        encryption_secret: str,
        tolerance_radius: int = DEFAULT_TOLERANCE_RADIUS,
    ) -> str:
        cls._validate_points(
            image_id, image_width, image_height, points, tolerance_radius
        )
        payload = json.dumps(
            {
                "image_id": image_id.strip(),
                "image_width": image_width,
                "image_height": image_height,
                "tolerance_radius": tolerance_radius,
                "points": [[float(x), float(y)] for x, y in points],
            },
            separators=(",", ":"),
            sort_keys=True,
        )
        return cls._fernet(encryption_secret).encrypt(payload.encode()).decode()

    @classmethod
    def verify_credential(
        cls,
        image_id: str,
        image_width: int,
        image_height: int,
        points: Sequence[tuple[float, float]],
        verifier: str,
        encrypted_points: str | None,
        tolerance_radius: int,
        encryption_secret: str,
    ) -> bool:
        if encrypted_points is None:
            return False
        try:
            cls._validate_points(image_id, image_width, image_height, points)
            payload = cls._fernet(encryption_secret).decrypt(
                encrypted_points.encode()
            )
            saved = json.loads(payload)
            if (
                saved["image_id"] != image_id.strip()
                or saved["image_width"] != image_width
                or saved["image_height"] != image_height
                or saved["tolerance_radius"] != tolerance_radius
            ):
                return False
            reference_points = [
                (float(point[0]), float(point[1])) for point in saved["points"]
            ]
            reference_representation = cls._canonical_representation(
                image_id,
                image_width,
                image_height,
                reference_points,
                tolerance_radius,
            )
            if not verify_secret(reference_representation, verifier):
                return False
            cls._validate_points(
                image_id,
                image_width,
                image_height,
                reference_points,
                tolerance_radius,
            )
            return all(
                math.hypot(current_x - saved_x, current_y - saved_y)
                <= tolerance_radius
                for (current_x, current_y), (saved_x, saved_y) in zip(
                    points, reference_points
                )
            )
        except (
            IndexError,
            KeyError,
            TypeError,
            ValueError,
            InvalidToken,
            UnicodeDecodeError,
        ):
            return False

    @classmethod
    def measure_repetition_deviations(
        cls,
        image_id: str,
        image_width: int,
        image_height: int,
        points: Sequence[tuple[float, float]],
        verifier: str,
        encrypted_points: str | None,
        tolerance_radius: int,
        encryption_secret: str,
    ) -> tuple[list[tuple[float, float]], list[float]] | None:
        if encrypted_points is None:
            return None
        try:
            cls._validate_points(image_id, image_width, image_height, points)
            if len(set(points)) != 5:
                return None
            payload = cls._fernet(encryption_secret).decrypt(
                encrypted_points.encode()
            )
            saved = json.loads(payload)
            if (
                saved["image_id"] != image_id.strip()
                or saved["image_width"] != image_width
                or saved["image_height"] != image_height
                or saved["tolerance_radius"] != tolerance_radius
            ):
                return None
            reference_points = [
                (float(point[0]), float(point[1])) for point in saved["points"]
            ]
            reference_representation = cls._canonical_representation(
                image_id,
                image_width,
                image_height,
                reference_points,
                tolerance_radius,
            )
            if not verify_secret(reference_representation, verifier):
                return None
            cls._validate_points(
                image_id,
                image_width,
                image_height,
                reference_points,
                tolerance_radius,
            )
            return reference_points, [
                math.hypot(current_x - saved_x, current_y - saved_y)
                for (current_x, current_y), (saved_x, saved_y) in zip(
                    points, reference_points
                )
            ]
        except (
            IndexError,
            KeyError,
            TypeError,
            ValueError,
            InvalidToken,
            UnicodeDecodeError,
        ):
            return None

    @classmethod
    def max_safe_tolerance_radius(
        cls, reference_points: Sequence[tuple[float, float]]
    ) -> int:
        minimum_distance = min(
            math.hypot(x - other_x, y - other_y)
            for index, (x, y) in enumerate(reference_points)
            for other_x, other_y in reference_points[index + 1 :]
        )
        return min(
            MAX_TOLERANCE_RADIUS,
            math.ceil(minimum_distance / 2) - 1,
        )

    @classmethod
    def estimate_tolerance_radius(
        cls,
        max_deviation: float,
        reference_points: Sequence[tuple[float, float]],
    ) -> int:
        max_safe_radius = cls.max_safe_tolerance_radius(reference_points)
        if max_safe_radius < MIN_TOLERANCE_RADIUS:
            raise ValueError("Passpoints are too close for a safe tolerance.")
        estimated_radius = math.ceil(max_deviation + 2)
        return min(
            max(MIN_TOLERANCE_RADIUS, estimated_radius),
            max_safe_radius,
        )

    @staticmethod
    def _fernet(encryption_secret: str) -> Fernet:
        secret = encryption_secret.encode("utf-8")
        if len(secret) < 32:
            raise ValueError("AUTH_TOKEN_SECRET must contain at least 32 bytes.")
        key = base64.urlsafe_b64encode(
            hashlib.sha256(_ENCRYPTION_KEY_CONTEXT + secret).digest()
        )
        return Fernet(key)

    @staticmethod
    def _canonical_representation(
        image_id: str,
        image_width: int,
        image_height: int,
        points: Sequence[tuple[float, float]],
        tolerance_radius: int,
    ) -> str:
        return json.dumps(
            {
                "version": 4,
                "image_id": image_id.strip(),
                "image_width": image_width,
                "image_height": image_height,
                "tolerance_radius": tolerance_radius,
                "points": [[float(x), float(y)] for x, y in points],
            },
            ensure_ascii=True,
            separators=(",", ":"),
            sort_keys=True,
        )

    @classmethod
    def _validate_points(
        cls,
        image_id: str,
        image_width: int,
        image_height: int,
        points: Sequence[tuple[float, float]],
        tolerance_radius: int | None = None,
    ) -> None:
        if not image_id.strip() or image_width <= 0 or image_height <= 0:
            raise ValueError("Image identity and dimensions are required.")
        if len(points) != 5:
            raise ValueError("A Passpoints credential requires five points.")
        if tolerance_radius is not None and not (
            MIN_TOLERANCE_RADIUS <= tolerance_radius <= MAX_TOLERANCE_RADIUS
        ):
            raise ValueError("Tolerance radius must be between 5 and 30 pixels.")

        for x, y in points:
            if not math.isfinite(x) or not math.isfinite(y):
                raise ValueError("Point coordinates must be finite.")
            if not 0 <= x <= image_width or not 0 <= y <= image_height:
                raise ValueError("Point coordinates must be inside the image.")

        if tolerance_radius is not None:
            minimum_distance = 2 * tolerance_radius
            for index, (x, y) in enumerate(points):
                if any(
                    math.hypot(x - other_x, y - other_y) <= minimum_distance
                    for other_x, other_y in points[index + 1 :]
                ):
                    raise ValueError("Passpoints must not be too close together.")

================================================
FILE: app/core/**init**.py
================================================
[Empty file]

================================================
FILE: app/core/config/**init**.py
================================================
[Empty file]

================================================
FILE: app/core/config/image_parameters.py
================================================
SUPPORTED_IMAGE_SIZES = frozenset({
(800, 480),
(1366, 768),
(1920, 1080),
})

def is_supported_image_size(width: int, height: int) -> bool:
return (width, height) in SUPPORTED_IMAGE_SIZES

================================================
FILE: app/core/config/settings.py
================================================
import os
from dataclasses import dataclass
from dotenv import load_dotenv

load_dotenv()

@dataclass(frozen=True, slots=True)
class Settings:
"""Configuración de ejecución de la API."""

    app_name: str = "Passpoints Weak Password Detection API"
    app_version: str = "1.0.0"
    host: str = "0.0.0.0"
    port: int = 8000
    database_url: str = ""
    auth_token_secret: str = ""

    @classmethod
    def from_environment(cls) -> "Settings":
    	"""Construye la configuración usando variables de entorno opcionales."""
    	defaults = cls()
    	return cls(
    		app_name=os.getenv("PASSPOINTS_APP_NAME", defaults.app_name),
    		app_version=os.getenv("PASSPOINTS_APP_VERSION", defaults.app_version),
    		host=os.getenv("PASSPOINTS_HOST", defaults.host),
    		port=int(os.getenv("PASSPOINTS_PORT", str(defaults.port))),
    		database_url=os.getenv("DATABASE_URL", defaults.database_url),
    		auth_token_secret=os.getenv("AUTH_TOKEN_SECRET", defaults.auth_token_secret),
    	)

settings = Settings.from_environment()

================================================
FILE: app/core/config/statistical_parameters.py
================================================
DEFAULT_ALPHA = 0.05
MIN_ALPHA = 1e-12
MAX_ALPHA = 1 - MIN_ALPHA

================================================
FILE: app/domain/**init**.py
================================================
[Empty file]

================================================
FILE: app/domain/analysis_method.py
================================================
from enum import Enum

class AnalysisMethod(str, Enum):
"""Names of analysis methodologies implemented by the system."""

    DELAUNAY_STATISTICAL = "delaunay_statistical"

================================================
FILE: app/domain/analysis_result.py
================================================
from dataclasses import dataclass

@dataclass(frozen=True, slots=True)
class TestResult:
"""
Resultado de una prueba estadística.
"""

    statistic: float
    critical_value: float
    reject_null: bool
    alpha: float

@dataclass(frozen=True, slots=True)
class AnalysisResult:
"""
Resultado completo del análisis de una contraseña Passpoints.
"""

    average_perimeter: float
    average_max_angle: float
    perimeter_test: TestResult | None
    angle_test: TestResult | None
    method: str = "delaunay_statistical"

================================================
FILE: app/domain/point.py
================================================
from dataclasses import dataclass

@dataclass(frozen=True, slots=True)
class Point:
"""
Representa un punto de coordenadas (x, y) dentro de la imagen.
"""

    x: float
    y: float

================================================
FILE: app/domain/security_assessment.py
================================================
from dataclasses import dataclass, field

@dataclass(frozen=True, slots=True)
class PatternDetail:
pattern_id: str
methods: tuple[str, ...]

@dataclass(frozen=True, slots=True)
class SecurityAssessment:
"""Interpretación cualitativa de los tests estadísticos."""

    is_weak: bool
    level: str
    patterns: list[str]
    title: str
    explanation: str
    pattern_details: list[PatternDetail] = field(default_factory=list)

================================================
FILE: app/domain/triangle.py
================================================
from dataclasses import dataclass

from app.domain.point import Point

@dataclass(frozen=True, slots=True)
class Triangle:
"""
Representa un triángulo formado por tres puntos.
"""

    vertices: tuple[Point, Point, Point]

================================================
FILE: app/domain/triangulation.py
================================================
from dataclasses import dataclass

from app.domain.triangle import Triangle

@dataclass(frozen=True, slots=True)
class Triangulation:
"""
Representa el resultado de una triangulación.
"""

    triangles: tuple[Triangle, ...]

================================================
FILE: app/geometry/**init**.py
================================================
[Empty file]

================================================
FILE: app/geometry/geometry_utils.py
================================================
from math import hypot

from app.domain.point import Point

def cross*product(
origin: Point,
first: Point,
second: Point,
) -> float:
"""Calcula el producto cruzado 2D de los vectores desde `origin`."""
return (
(first.x - origin.x) * (second.y - origin.y) - (first.y - origin.y) \_ (second.x - origin.x)
)

def are_collinear(
first: Point,
second: Point,
third: Point,
tolerance: float = 1e-12,
) -> bool:
"""Determina colinealidad usando una tolerancia angular relativa.

    La comparación relativa evita que el resultado dependa de la escala de
    las coordenadas. ``tolerance`` aproxima el seno mínimo del ángulo entre
    los vectores; no representa una distancia en píxeles.
    """
    if tolerance < 0:
        raise ValueError("tolerance must be non-negative")

    first_length = hypot(first.x - second.x, first.y - second.y)
    second_length = hypot(first.x - third.x, first.y - third.y)
    determinant = abs(cross_product(first, second, third))

    if first_length == 0 or second_length == 0:
        return True

    return determinant <= tolerance * first_length * second_length

================================================
FILE: app/geometry/delaunay/**init**.py
================================================
[Empty file]

================================================
FILE: app/geometry/delaunay/converter.py
================================================
from app.domain.point import Point

def points_from_coordinates(
coordinates: list[tuple[float, float]],
) -> list[Point]:
"""
Convierte coordenadas simples (x, y) en objetos Point.
"""
return [
Point(x=x, y=y)
for x, y in coordinates
]

================================================
FILE: app/geometry/delaunay/triangulator.py
================================================
import numpy as np
from scipy.spatial import Delaunay as SciPyDelaunay
from scipy.spatial import QhullError

from app.domain.point import Point
from app.domain.triangle import Triangle
from app.domain.triangulation import Triangulation
from app.geometry.triangle.validation import (
TriangleValidationError,
validate_triangle,
)
from app.geometry.delaunay.validator import (
DelaunayValidationError,
validate_points,
)

def triangulate(points: list[Point]) -> Triangulation:
"""
Construye la triangulación de Delaunay de los cinco puntos.
"""

    validate_points(points)

    coordinates = np.asarray(
        [(point.x, point.y) for point in points],
        dtype=float,
    )

    try:
        delaunay = SciPyDelaunay(coordinates)
    except QhullError as exc:
        raise DelaunayValidationError(
            "The points do not admit a valid Delaunay triangulation."
        ) from exc

    triangles = tuple(
        Triangle(
            tuple(
                points[int(index)]
                for index in simplex
            )
        )
        for simplex in delaunay.simplices
    )

    try:
        for triangle in triangles:
            validate_triangle(triangle)
    except TriangleValidationError as exc:
        raise DelaunayValidationError(
            "Delaunay produced a degenerate triangle.",
            validation_type="degenerate_triangle",
        ) from exc

    return Triangulation(
        triangles=triangles,
    )

================================================
FILE: app/geometry/delaunay/validator.py
================================================
from app.domain.point import Point
from app.geometry.geometry_utils import are_collinear

class DelaunayValidationError(ValueError):
"""Error producido cuando los puntos no son válidos para Delaunay."""

    def __init__(self, message: str, validation_type: str = "unknown", details: dict = None):
        self.message = message
        self.validation_type = validation_type
        self.details = details or {}
        super().__init__(self.message)

def validate_points(points: list[Point]) -> None:
"""Valida cantidad, unicidad y no-colinealidad de los cinco puntos."""
if len(points) != 5:
raise DelaunayValidationError(
"A PassPoints password must contain exactly five points.",
validation_type="point_count",
details={"expected": 5, "received": len(points)},
)

    if len(set(points)) != 5:
        raise DelaunayValidationError(
            "The five points must be unique. Duplicate points detected.",
            validation_type="duplicate_points",
            details={"duplicate_indices": _find_duplicates(points)},
        )

    origin = points[0]
    for first_index in range(1, 4):
        for second_index in range(first_index + 1, 5):
            if not are_collinear(origin, points[first_index], points[second_index]):
                return

    raise DelaunayValidationError(
        "The five points cannot be collinear. Points must form a non-degenerate triangle.",
        validation_type="collinear_points",
        details={"all_points": [(point.x, point.y) for point in points]},
    )

def \_find_duplicates(points: list[Point]) -> list[tuple[int, int]]:
"""Devuelve los pares de índices que contienen puntos duplicados."""
duplicates = []
for i in range(len(points)):
for j in range(i + 1, len(points)):
if points[i] == points[j]:
duplicates.append((i, j))
return duplicates

================================================
FILE: app/geometry/distance/**init**.py
================================================
[Empty file]

================================================
FILE: app/geometry/distance/euclidean.py
================================================
from math import hypot

from app.domain.point import Point

def euclidean_distance(first: Point, second: Point) -> float:
"""
Calcula la distancia euclidiana entre dos puntos.
"""
return hypot(
first.x - second.x,
first.y - second.y,
)

================================================
FILE: app/geometry/distance/matrix.py
================================================
from math import hypot

from app.domain.point import Point

def distance_matrix(points: list[Point]) -> list[list[float]]:
"""
Calcula la matriz de distancias euclidianas entre todos los puntos.
"""
return [
[
hypot(
first.x - second.x,
first.y - second.y,
)
for second in points
]
for first in points
]

================================================
FILE: app/geometry/triangle/**init**.py
================================================
[Empty file]

================================================
FILE: app/geometry/triangle/angles.py
================================================
from math import acos, degrees

from app.domain.triangle import Triangle
from app.geometry.triangle.sides import triangle_side_lengths
from app.geometry.triangle.validation import validate_triangle

def \_safe_acos(value: float) -> float:
"""
Limita el valor al intervalo [-1, 1] antes de aplicar acos,
evitando errores producidos por redondeo numérico.
"""
return acos(max(-1.0, min(1.0, value)))

def triangle_angles_degrees(
triangle: Triangle,
) -> tuple[float, float, float]:
"""
Calcula los tres ángulos interiores de un triángulo
y los devuelve en grados.
"""
validate_triangle(triangle)
a, b, c = triangle_side_lengths(triangle)

    angle_a = degrees(
        _safe_acos(
            (b**2 + c**2 - a**2) / (2 * b * c)
        )
    )

    angle_b = degrees(
        _safe_acos(
            (a**2 + c**2 - b**2) / (2 * a * c)
        )
    )

    angle_c = degrees(
        _safe_acos(
            (a**2 + b**2 - c**2) / (2 * a * b)
        )
    )

    return angle_a, angle_b, angle_c

def triangle_max_angle_degrees(
triangle: Triangle,
) -> float:
"""
Devuelve el mayor de los tres ángulos interiores.
"""
return max(triangle_angles_degrees(triangle))

def average_max_delaunay_angle(
triangles: tuple[Triangle, ...],
) -> float:
"""
Calcula el promedio de los ángulos máximos de los triángulos
de una triangulación de Delaunay.
"""
if not triangles:
raise ValueError(
"At least one Delaunay triangle is required."
)

    total = sum(
        triangle_max_angle_degrees(triangle)
        for triangle in triangles
    )

    return total / len(triangles)

================================================
FILE: app/geometry/triangle/perimeter.py
================================================
from app.domain.triangle import Triangle
from app.geometry.triangle.sides import triangle_side_lengths

def triangle_perimeter(triangle: Triangle) -> float:
"""
Calcula el perímetro de un triángulo.
"""
a, b, c = triangle_side_lengths(triangle)

    return a + b + c

def average_delaunay_perimeter(
triangles: tuple[Triangle, ...],
) -> float:
"""
Calcula el promedio de los perímetros de los triángulos
de una triangulación de Delaunay.
"""
if not triangles:
raise ValueError(
"At least one Delaunay triangle is required."
)

    total = sum(
        triangle_perimeter(triangle)
        for triangle in triangles
    )

    return total / len(triangles)

================================================
FILE: app/geometry/triangle/sides.py
================================================
from app.domain.triangle import Triangle
from app.geometry.distance.euclidean import euclidean_distance

def triangle_side_lengths(
triangle: Triangle,
) -> tuple[float, float, float]:
"""
Calcula las longitudes de los tres lados de un triángulo.

    Retorna:
        (a, b, c)
    """
    first, second, third = triangle.vertices

    return (
        euclidean_distance(second, third),
        euclidean_distance(first, third),
        euclidean_distance(first, second),
    )

================================================
FILE: app/geometry/triangle/validation.py
================================================
from app.domain.triangle import Triangle
from app.geometry.geometry_utils import are_collinear
from app.geometry.triangle.sides import triangle_side_lengths

class TriangleValidationError(ValueError):
"""Error producido cuando un triángulo no es geométricamente válido."""

def validate_triangle(triangle: Triangle) -> None:
"""Rechaza triángulos con lados nulos o vértices colineales/casi colineales."""
a, b, c = triangle_side_lengths(triangle)

    if min(a, b, c) <= 0:
        raise TriangleValidationError("Triangle sides must be greater than zero.")

    if are_collinear(*triangle.vertices):
        raise TriangleValidationError(
            "Triangle vertices must not be collinear or nearly collinear."
        )

    if a + b <= c or a + c <= b or b + c <= a:
        raise TriangleValidationError("The triangle violates the triangle inequality.")

================================================
FILE: app/infrastructure/**init**.py
================================================
[Empty file]

================================================
FILE: app/infrastructure/database/**init**.py
================================================
"""Database infrastructure adapters."""

================================================
FILE: app/infrastructure/database/base.py
================================================
from sqlalchemy.orm import DeclarativeBase

class Base(DeclarativeBase):
"""Base declarativa para los modelos de persistencia."""

================================================
FILE: app/infrastructure/database/session.py
================================================
from collections.abc import Generator
from threading import Lock

from sqlalchemy import create_engine
from sqlalchemy.engine import Engine
from sqlalchemy.orm import Session, sessionmaker

from app.core.config.settings import settings

\_engine: Engine | None = None
\_session_factory: sessionmaker[Session] | None = None
\_engine_lock = Lock()

def create_database_engine(database_url: str | None = None) -> Engine:
"""Crea el engine de base de datos a partir de la configuración."""
url = database_url or settings.database_url
if not url:
raise RuntimeError(
"DATABASE_URL no está configurada. "
"Define una URL PostgreSQL antes de usar la persistencia."
)
return create_engine(url, pool_pre_ping=True)

def create_session_factory(
database_url: str | None = None,
) -> sessionmaker[Session]:
"""Crea una fábrica de sesiones independiente para cada contexto."""
return sessionmaker(
bind=create_database_engine(database_url),
autoflush=False,
expire_on_commit=False,
)

def get_session_factory() -> sessionmaker[Session]:
global \_engine, \_session_factory
if \_session_factory is None:
with \_engine_lock:
if \_session_factory is None:
\_engine = create_database_engine()
\_session_factory = sessionmaker(
bind=\_engine,
autoflush=False,
expire_on_commit=False,
)
return \_session_factory

def dispose_database_engine() -> None:
global \_engine, \_session_factory
with \_engine_lock:
if \_engine is not None:
\_engine.dispose()
\_engine = None
\_session_factory = None

def get_db_session() -> Generator[Session, None, None]:
session = get_session_factory()()
try:
yield session
except BaseException:
session.rollback()
raise
finally:
session.close()

================================================
FILE: app/infrastructure/database/models/**init**.py
================================================
from app.infrastructure.database.models.attempt import Attempt
from app.infrastructure.database.models.graphical_password import GraphicalPassword
from app.infrastructure.database.models.registration import (
RegistrationAttempt,
RegistrationDraft,
)
from app.infrastructure.database.models.study_session import StudySession
from app.infrastructure.database.models.user import User

**all** = [
"Attempt",
"GraphicalPassword",
"RegistrationAttempt",
"RegistrationDraft",
"StudySession",
"User",
]

================================================
FILE: app/infrastructure/database/models/attempt.py
================================================
from datetime import datetime
from typing import TYPE_CHECKING
from uuid import UUID, uuid4

from sqlalchemy import ARRAY, Boolean, DateTime, ForeignKey, Integer, String, func
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.infrastructure.database.base import Base

if TYPE_CHECKING:
from app.infrastructure.database.models.study_session import StudySession

class Attempt(Base):
**tablename** = "attempts"

    id: Mapped[UUID] = mapped_column(primary_key=True, default=uuid4)
    study_session_id: Mapped[UUID] = mapped_column(
        ForeignKey("study_sessions.id", ondelete="CASCADE"), index=True
    )
    duration_ms: Mapped[int] = mapped_column(Integer)
    accepted: Mapped[bool] = mapped_column(Boolean)
    weak: Mapped[bool] = mapped_column(Boolean)
    detected_patterns: Mapped[list[str]] = mapped_column(
        ARRAY(String), default=list
    )
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), server_default=func.now()
    )

    study_session: Mapped["StudySession"] = relationship(back_populates="attempts")

================================================
FILE: app/infrastructure/database/models/graphical_password.py
================================================
from datetime import datetime
from typing import TYPE_CHECKING
from uuid import UUID, uuid4

from sqlalchemy import Boolean, DateTime, ForeignKey, Integer, String, Text, func
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.infrastructure.database.base import Base

if TYPE_CHECKING:
from app.infrastructure.database.models.user import User

class GraphicalPassword(Base):
**tablename** = "graphical_passwords"

    id: Mapped[UUID] = mapped_column(primary_key=True, default=uuid4)
    user_id: Mapped[UUID] = mapped_column(
        ForeignKey("users.id", ondelete="CASCADE"), index=True
    )
    image_id: Mapped[str] = mapped_column(String(255))
    verifier: Mapped[str] = mapped_column(Text)
    encrypted_points: Mapped[str | None] = mapped_column(Text, nullable=True)
    tolerance_radius: Mapped[int] = mapped_column(Integer, nullable=False, default=10)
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

================================================
FILE: app/infrastructure/database/models/registration.py
================================================
from datetime import datetime
from uuid import UUID, uuid4

from sqlalchemy import Boolean, DateTime, Float, ForeignKey, Integer, String, Text, func
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.infrastructure.database.base import Base

class RegistrationDraft(Base):
**tablename** = "registration_drafts"

    id: Mapped[UUID] = mapped_column(primary_key=True, default=uuid4)
    username: Mapped[str] = mapped_column(String(100), nullable=False, index=True)
    email: Mapped[str] = mapped_column(String(254), nullable=False, index=True)
    image_id: Mapped[str] = mapped_column(String(255), nullable=False)
    image_width: Mapped[int] = mapped_column(Integer, nullable=False)
    image_height: Mapped[int] = mapped_column(Integer, nullable=False)
    verifier: Mapped[str | None] = mapped_column(Text, nullable=True)
    tolerance_radius: Mapped[int] = mapped_column(Integer, nullable=False)
    tolerance_mode: Mapped[str] = mapped_column(
        String(16), nullable=False, default="adaptive", server_default="adaptive"
    )
    max_successful_deviation: Mapped[float] = mapped_column(
        Float, default=0, server_default="0", nullable=False
    )
    encrypted_points: Mapped[str | None] = mapped_column(Text, nullable=True)
    consecutive_successes: Mapped[int] = mapped_column(
        Integer, default=1, server_default="1", nullable=False
    )
    attempt_count: Mapped[int] = mapped_column(
        Integer, default=1, server_default="1", nullable=False
    )
    is_completed: Mapped[bool] = mapped_column(
        Boolean, default=False, server_default="false", nullable=False
    )
    user_id: Mapped[UUID | None] = mapped_column(
        ForeignKey("users.id", ondelete="SET NULL"), nullable=True
    )
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), server_default=func.now(), nullable=False
    )
    updated_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        server_default=func.now(),
        onupdate=func.now(),
        nullable=False,
    )

    attempts: Mapped[list["RegistrationAttempt"]] = relationship(
        back_populates="draft",
        cascade="all, delete-orphan",
        order_by="RegistrationAttempt.attempt_number",
    )

class RegistrationAttempt(Base):
**tablename** = "registration_attempts"

    id: Mapped[UUID] = mapped_column(primary_key=True, default=uuid4)
    registration_id: Mapped[UUID] = mapped_column(
        ForeignKey("registration_drafts.id", ondelete="CASCADE"),
        nullable=False,
        index=True,
    )
    attempt_number: Mapped[int] = mapped_column(Integer, nullable=False)
    is_correct: Mapped[bool] = mapped_column(Boolean, nullable=False)
    consecutive_successes: Mapped[int] = mapped_column(Integer, nullable=False)
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), server_default=func.now(), nullable=False
    )

    draft: Mapped[RegistrationDraft] = relationship(back_populates="attempts")

================================================
FILE: app/infrastructure/database/models/study_session.py
================================================
from datetime import datetime
from typing import TYPE_CHECKING
from uuid import UUID, uuid4

from sqlalchemy import DateTime, ForeignKey, Integer, func
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.infrastructure.database.base import Base

if TYPE_CHECKING:
from app.infrastructure.database.models.attempt import Attempt
from app.infrastructure.database.models.user import User

class StudySession(Base):
**tablename** = "study_sessions"

    id: Mapped[UUID] = mapped_column(primary_key=True, default=uuid4)
    user_id: Mapped[UUID | None] = mapped_column(
        ForeignKey("users.id", ondelete="SET NULL"), index=True, nullable=True
    )
    started_at: Mapped[datetime] = mapped_column(DateTime(timezone=True))
    completed_at: Mapped[datetime | None] = mapped_column(
        DateTime(timezone=True), nullable=True
    )
    duration_ms: Mapped[int | None] = mapped_column(Integer, nullable=True)
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), server_default=func.now()
    )

    user: Mapped["User | None"] = relationship(back_populates="study_sessions")
    attempts: Mapped[list["Attempt"]] = relationship(
        back_populates="study_session", cascade="all, delete-orphan"
    )

================================================
FILE: app/infrastructure/database/models/user.py
================================================
from datetime import datetime
from typing import TYPE_CHECKING
from uuid import UUID, uuid4

from sqlalchemy import Boolean, DateTime, Integer, String, func
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.infrastructure.database.base import Base

if TYPE_CHECKING:
from app.infrastructure.database.models.graphical_password import GraphicalPassword
from app.infrastructure.database.models.study_session import StudySession

class User(Base):
**tablename** = "users"

    id: Mapped[UUID] = mapped_column(primary_key=True, default=uuid4)
    username: Mapped[str] = mapped_column(String(100), unique=True, index=True)
    email: Mapped[str | None] = mapped_column(
        String(254), unique=True, index=True, nullable=True
    )
    password_hash: Mapped[str | None] = mapped_column(String(255), nullable=True)
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), server_default=func.now()
    )
    updated_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), server_default=func.now(), onupdate=func.now()
    )
    is_active: Mapped[bool] = mapped_column(Boolean, default=True)
    graphical_password_repetition_count: Mapped[int] = mapped_column(
        Integer, default=2, server_default="2", nullable=False
    )
    graphical_password_verified: Mapped[bool] = mapped_column(
        Boolean, default=True, server_default="true", nullable=False
    )
    graphical_passwords: Mapped[list["GraphicalPassword"]] = relationship(
        back_populates="user", cascade="all, delete-orphan"
    )
    study_sessions: Mapped[list["StudySession"]] = relationship(
        back_populates="user"
    )

================================================
FILE: app/infrastructure/database/repositories/**init**.py
================================================
from app.infrastructure.database.repositories.attempt_repository import AttemptRepository
from app.infrastructure.database.repositories.graphical_password_repository import (
GraphicalPasswordRepository,
)
from app.infrastructure.database.repositories.study_session_repository import (
StudySessionRepository,
)
from app.infrastructure.database.repositories.user_repository import UserRepository

**all** = [
"AttemptRepository",
"GraphicalPasswordRepository",
"StudySessionRepository",
"UserRepository",
]

================================================
FILE: app/infrastructure/database/repositories/attempt_repository.py
================================================
from uuid import UUID

from sqlalchemy import select
from sqlalchemy.orm import Session

from app.infrastructure.database.models.attempt import Attempt

class AttemptRepository:
def **init**(self, session: Session):
self.session = session

    def add(self, attempt: Attempt) -> Attempt:
        self.session.add(attempt)
        self.session.flush()
        return attempt

    def list_by_study_session(self, study_session_id: UUID) -> list[Attempt]:
        return list(
            self.session.scalars(
                select(Attempt).where(
                    Attempt.study_session_id == study_session_id
                )
            )
        )

================================================
FILE: app/infrastructure/database/repositories/graphical_password_repository.py
================================================
from uuid import UUID

from sqlalchemy import select
from sqlalchemy.orm import Session

from app.infrastructure.database.models.graphical_password import GraphicalPassword

class GraphicalPasswordRepository:
def **init**(self, session: Session):
self.session = session

    def add(self, graphical_password: GraphicalPassword) -> GraphicalPassword:
        self.session.add(graphical_password)
        self.session.flush()
        return graphical_password

    def list_by_user(self, user_id: UUID) -> list[GraphicalPassword]:
        return list(
            self.session.scalars(
                select(GraphicalPassword).where(
                    GraphicalPassword.user_id == user_id
                )
            )
        )

    def list_active_by_user_and_image(
        self, user_id: UUID, image_id: str
    ) -> list[GraphicalPassword]:
        return list(
            self.session.scalars(
                select(GraphicalPassword).where(
                    GraphicalPassword.user_id == user_id,
                    GraphicalPassword.image_id == image_id,
                    GraphicalPassword.is_active.is_(True),
                )
            )
        )

================================================
FILE: app/infrastructure/database/repositories/study_session_repository.py
================================================
from uuid import UUID

from sqlalchemy import select
from sqlalchemy.orm import Session

from app.infrastructure.database.models.study_session import StudySession

class StudySessionRepository:
def **init**(self, session: Session):
self.session = session

    def add(self, study_session: StudySession) -> StudySession:
        self.session.add(study_session)
        self.session.flush()
        return study_session

    def get_by_id(self, session_id: UUID) -> StudySession | None:
        return self.session.get(StudySession, session_id)

    def list_by_user(self, user_id: UUID) -> list[StudySession]:
        return list(
            self.session.scalars(
                select(StudySession).where(StudySession.user_id == user_id)
            )
        )

================================================
FILE: app/infrastructure/database/repositories/user_repository.py
================================================
from uuid import UUID

from sqlalchemy import select
from sqlalchemy.orm import Session

from app.infrastructure.database.models.user import User

class UserRepository:
def **init**(self, session: Session):
self.session = session

    def add(self, user: User) -> User:
        self.session.add(user)
        self.session.flush()
        return user

    def get_by_id(self, user_id: UUID) -> User | None:
        return self.session.get(User, user_id)

    def get_by_username(self, username: str) -> User | None:
        return self.session.scalar(select(User).where(User.username == username))

    def get_by_email(self, email: str) -> User | None:
        return self.session.scalar(select(User).where(User.email == email))

    def email_exists(self, email: str) -> bool:
        return self.get_by_email(email) is not None

================================================
FILE: app/reporting/**init**.py
================================================
[Empty file]

================================================
FILE: app/reporting/console.py
================================================
from typing import Any

def print*section(title: str) -> None:
print()
print("=" * 72)
print(title)
print("=" \_ 72)

def print_step(
name: str,
status: str = "OK",
) -> None:
symbol = "✓" if status == "OK" else "✗"

    print(f"  {symbol} {name}")

def print_value(
label: str,
value: Any,
) -> None:
print(f" {label}: {value}")

def print_result(
label: str,
value: Any,
) -> None:
print()
print(f" RESULTADO: {label}")
print(f" {value}")

================================================
FILE: app/reporting/models.py
================================================
from dataclasses import dataclass

@dataclass(frozen=True, slots=True)
class TestReport:
name: str
description: str
statistic: float
critical_value: float
alpha: float
reject_null: bool

    @property
    def decision(self) -> str:
        if self.reject_null:
            return "REJECT H0"

        return "DO NOT REJECT H0"

================================================
FILE: app/statistics/**init**.py
================================================
[Empty file]

================================================
FILE: app/statistics/hypothesis.py
================================================
def reject_null_right_tail(statistic: float, critical_value: float) -> bool:
"""Decide una prueba unilateral derecha."""
return statistic > critical_value

def reject_null_two_tailed(statistic: float, critical_value: float) -> bool:
"""Decide una prueba bilateral usando un valor crítico positivo."""
return statistic < -critical_value or statistic > critical_value

================================================
FILE: app/statistics/statistical_utils.py
================================================
def validate_alpha(alpha: float) -> None:
if not 0 < alpha < 1:
raise ValueError("Alpha must be between 0 and 1.")

================================================
FILE: app/statistics/angle_test/**init**.py
================================================
[Empty file]

================================================
FILE: app/statistics/angle_test/critical_region.py
================================================
from statistics import NormalDist

def critical_value(alpha: float) -> float:
"""
Calcula el valor crítico z_alpha para un test unilateral
de cola derecha basado en la distribución normal estándar.
"""

    if not 0 < alpha < 1:
        raise ValueError("Alpha must be between 0 and 1.")

    return NormalDist().inv_cdf(1 - alpha)

def is_in_critical_region(
statistic: float,
alpha: float,
) -> bool:
"""
Determina si el estadístico pertenece a la región crítica.

    Para este test:

        RC = {Z : Z > z_alpha}
    """

    return statistic > critical_value(alpha)

================================================
FILE: app/statistics/angle_test/normal_distribution.py
================================================
from dataclasses import dataclass

@dataclass(frozen=True, slots=True)
class NormalDistributionParameters:
mean: float
standard_deviation: float

AMADT_PARAMETERS = NormalDistributionParameters(
mean=111.8,
standard_deviation=17.2,
)

================================================
FILE: app/statistics/angle_test/standardization.py
================================================
import math

from app.statistics.angle_test.normal_distribution import (
AMADT_PARAMETERS,
)

def standardize(
average_max_angle: float,
) -> float:
"""
Estandariza el promedio de los ángulos máximos
respecto a la distribución normal de referencia.

    Z = (X̄ - μ) / σ
    """

    if not math.isfinite(average_max_angle):
        raise ValueError("average_max_angle must be finite.")

    if AMADT_PARAMETERS.standard_deviation <= 0:
        raise ValueError("The reference standard deviation must be positive.")

    return (
        average_max_angle - AMADT_PARAMETERS.mean
    ) / AMADT_PARAMETERS.standard_deviation

================================================
FILE: app/statistics/angle_test/statistic.py
================================================
from app.statistics.angle_test.standardization import (
standardize,
)

def angle_statistic(
average_max_angle: float,
) -> float:
"""
Calcula el estadístico Z del test basado en
el promedio de los ángulos máximos.
"""

    return standardize(
        average_max_angle
    )

================================================
FILE: app/statistics/angle_test/test.py
================================================
from dataclasses import dataclass

from app.statistics.angle_test.critical_region import (
critical_value,
is_in_critical_region,
)
from app.statistics.angle_test.statistic import angle_statistic

DEFAULT_ALPHA = 0.05

@dataclass(frozen=True, slots=True)
class AngleTestResult:
"""
Resultado del test basado en el promedio de los
ángulos máximos de los triángulos de Delaunay.
"""

    average_max_angle: float
    statistic: float
    critical_value: float
    alpha: float
    reject_null: bool
    applicable: bool = True

def run_test(
average_max_angle: float,
alpha: float = DEFAULT_ALPHA,
image_width: int = 1920,
image_height: int = 1080,
) -> AngleTestResult:
"""
Ejecuta el test unilateral derecho para detectar
patrones Diag y Line.
"""

    statistic = angle_statistic(average_max_angle)
    critical = critical_value(alpha)
    applicable = (image_width, image_height) == (1920, 1080)

    return AngleTestResult(
        average_max_angle=average_max_angle,
        statistic=statistic,
        critical_value=critical,
        alpha=alpha,
        reject_null=(applicable and is_in_critical_region(statistic, alpha)),
        applicable=applicable,
    )

================================================
FILE: app/statistics/mean_distance_convex_hull/tests.py
================================================
"""Contrastes de Herrera para cinco puntos PassPoint.

Los parámetros PEC y AEC publicados están calibrados únicamente para 1920x1080.
Se usan únicamente las colas cuya capacidad de detección se reporta como efectiva
por la tesis: PEC cola izquierda (agrupamiento), AEC cola derecha (regularidad).
"""
from **future** import annotations

from dataclasses import dataclass
from math import isfinite, log
from statistics import NormalDist

@dataclass(frozen=True, slots=True)
class TestResult:
name: str
statistic: float
critical_lower: float
critical_upper: float
reject_null: bool
detected_pattern: str | None
alpha: float

DM_PARAMETERS = {
(800, 480): (339.0, 71.0),
(1366, 768): (568.0, 120.0),
(1920, 1080): (798.0, 168.0),
}
PEC_PARAMETERS_1920 = (-0.65612, 1.5922, 4575.1, 495.15)
AEC_WEIBULL_1920 = (2.2478, 500760.0) # forma a, escala b

def \_validate_alpha(alpha: float) -> None:
if not isfinite(alpha) or not 0 < alpha < 1:
raise ValueError("alpha debe estar entre 0 y 1 (excluidos).")

def \_two_tail_bounds(alpha: float) -> tuple[float, float]:
\_validate_alpha(alpha)
z = NormalDist().inv_cdf(1 - alpha / 2)
return -z, z

def run_dm(value: float, width: int, height: int, alpha: float = 0.05) -> TestResult:
\_validate_alpha(alpha)
if not isfinite(value):
raise ValueError("DM debe ser finita.")
try:
mu, sigma = DM_PARAMETERS[(width, height)]
except KeyError as exc:
raise ValueError(f"Resolución no calibrada para DM: {width}x{height}.") from exc
z = (value - mu) / sigma
lo, hi = \_two_tail_bounds(alpha)
pattern = "agrupado" if z < lo else "regular" if z > hi else None
return TestResult("DM", z, lo, hi, pattern is not None, pattern, alpha)

def run_pec(value: float, width: int, height: int, alpha: float = 0.05) -> TestResult:
\_validate_alpha(alpha)
if (width, height) != (1920, 1080):
raise ValueError("PEC solo está calibrado para imágenes de 1920x1080.")
if not isfinite(value):
raise ValueError("PEC debe ser finito.")
gamma, delta, scale, xi = PEC_PARAMETERS_1920
numerator = value - xi
denominator = scale + xi - value
if numerator <= 0 or denominator <= 0:
raise ValueError("PEC fuera del dominio de la transformación Johnson SB.")
z = gamma + delta \* log(numerator / denominator)
lo, hi = \_two_tail_bounds(alpha) # La tesis reporta detección efectiva de agrupamiento en la cola izquierda.
pattern = "agrupado" if z < lo else None
return TestResult("PEC", z, lo, hi, z < lo or z > hi, pattern, alpha)

def \_weibull_quantile(probability: float, shape: float, scale: float) -> float:
return scale \* (-log(1 - probability)) \*\* (1 / shape)

def run_aec(value: float, width: int, height: int, alpha: float = 0.05) -> TestResult:
\_validate_alpha(alpha)
if (width, height) != (1920, 1080):
raise ValueError("AEC solo está calibrado para imágenes de 1920x1080.")
if not isfinite(value) or value < 0:
raise ValueError("AEC debe ser finita y no negativa.")
shape, scale = AEC_WEIBULL_1920
lo = \_weibull_quantile(alpha / 2, shape, scale)
hi = \_weibull_quantile(1 - alpha / 2, shape, scale) # La tesis reporta detección efectiva de regularidad en la cola derecha.
pattern = "regular" if value > hi else None
return TestResult("AEC", value, lo, hi, value < lo or value > hi, pattern, alpha)

================================================
FILE: app/statistics/perimeter_test/**init**.py
================================================
[Empty file]

================================================
FILE: app/statistics/perimeter_test/critical_region.py
================================================
from statistics import NormalDist

def critical*value(alpha: float) -> float:
"""
Obtiene z*(alpha/2) para un test bilateral basado
en la distribución normal estándar.
"""
if not 0 < alpha < 1:
raise ValueError("Alpha must be between 0 and 1.")

    return NormalDist().inv_cdf(1 - alpha / 2)

def is_in_critical_region(
statistic: float,
alpha: float,
) -> bool:
"""
Determina si el estadístico pertenece a la región crítica
del test bilateral.

    RC = {z : Z < -z_(alpha/2) or Z > z_(alpha/2)}
    """
    critical = critical_value(alpha)

    return (
        statistic < -critical
        or statistic > critical
    )

================================================
FILE: app/statistics/perimeter_test/johnson_sb.py
================================================
from dataclasses import dataclass

@dataclass(frozen=True, slots=True)
class JohnsonSBParameters:
gamma: float
delta: float
lambda\_: float
xi: float

PARAMETERS*BY_IMAGE_SIZE = {
(800, 480): JohnsonSBParameters(
gamma=-0.44981,
delta=2.7884,
lambda*=2295.3,
xi=-365.06,
),
(1366, 768): JohnsonSBParameters(
gamma=-0.25323,
delta=1.9873,
lambda*=2700.2,
xi=8.2037,
),
(1920, 1080): JohnsonSBParameters(
gamma=-0.21458,
delta=2.0283,
lambda*=3940.5,
xi=-30.961,
),
}

================================================
FILE: app/statistics/perimeter_test/statistic.py
================================================
from dataclasses import dataclass

from app.statistics.perimeter_test.critical_region import (
critical_value,
is_in_critical_region,
)
from app.statistics.perimeter_test.johnson_sb import (
PARAMETERS_BY_IMAGE_SIZE,
)
from app.statistics.perimeter_test.transformation import transform

@dataclass(frozen=True, slots=True)
class PerimeterTestStatistic:
"""
Resultado del cálculo estadístico del test de perímetros.
"""

    statistic: float
    critical_value: float
    alpha: float
    reject_null: bool

def calculate_statistic(
average_perimeter: float,
image_width: int,
image_height: int,
) -> float:
"""
Calcula Z = JSB(P_D) utilizando los parámetros
correspondientes al tamaño de la imagen.
"""

    try:
        parameters = PARAMETERS_BY_IMAGE_SIZE[
            (image_width, image_height)
        ]
    except KeyError as exc:
        raise ValueError(
            f"Unsupported image size: "
            f"{image_width}x{image_height}."
        ) from exc

    return transform(
        average_perimeter,
        parameters,
    )

def evaluate(
average_perimeter: float,
image_width: int,
image_height: int,
alpha: float,
) -> PerimeterTestStatistic:
"""
Ejecuta el cálculo estadístico y aplica el criterio
de decisión del test bilateral.
"""

    statistic = calculate_statistic(
        average_perimeter,
        image_width,
        image_height,
    )

    critical = critical_value(alpha)

    return PerimeterTestStatistic(
        statistic=statistic,
        critical_value=critical,
        alpha=alpha,
        reject_null=is_in_critical_region(
            statistic,
            alpha,
        ),
    )

================================================
FILE: app/statistics/perimeter_test/test.py
================================================
from app.statistics.perimeter_test.statistic import (
PerimeterTestStatistic,
evaluate,
)

DEFAULT_ALPHA = 0.05

def run_test(
average_perimeter: float,
image_width: int,
image_height: int,
alpha: float = DEFAULT_ALPHA,
) -> PerimeterTestStatistic:
"""
Ejecuta el test de aleatoriedad basado en el promedio
de los perímetros de los triángulos de Delaunay.
"""

    return evaluate(
        average_perimeter=average_perimeter,
        image_width=image_width,
        image_height=image_height,
        alpha=alpha,
    )

================================================
FILE: app/statistics/perimeter_test/transformation.py
================================================
import math

from app.statistics.perimeter_test.johnson_sb import (
JohnsonSBParameters,
)

class JohnsonSBTransformationError(ValueError):
"""Error producido al aplicar una transformación Johnson SB inválida."""

def transform(
value: float,
parameters: JohnsonSBParameters,
) -> float:
"""
Transforma un valor mediante Johnson SB.

    Z = gamma + delta * ln(
        (value - xi) /
        (lambda + xi - value)
    )
    """

    if not math.isfinite(value):
        raise JohnsonSBTransformationError(
            "The value must be finite."
        )

    if not all(math.isfinite(parameter) for parameter in (
        parameters.gamma, parameters.delta, parameters.lambda_, parameters.xi
    )):
        raise JohnsonSBTransformationError(
            "Johnson SB parameters must be finite."
        )

    if parameters.delta <= 0 or parameters.lambda_ <= 0:
        raise JohnsonSBTransformationError(
            "Johnson SB delta and lambda parameters must be positive."
        )

    numerator = value - parameters.xi
    denominator = (
        parameters.lambda_
        + parameters.xi
        - value
    )

    if numerator <= 0 or denominator <= 0:
        raise JohnsonSBTransformationError(
            "The value is outside the Johnson SB domain."
        )

    return parameters.gamma + parameters.delta * math.log(
        numerator / denominator
    )

================================================
FILE: backups/passpoints_backup.backup
================================================
[Binary file]

================================================
FILE: backups/passpoints_backup.sql
================================================
--
-- PostgreSQL database dump
--

\restrict qOJvEuTceVQPLRJbbPq4ZEOQ9iKMX3DIRouvt9wX5fH3TzN7JzWJmKTmwP0v9Vx

-- Dumped from database version 18.6
-- Dumped by pg_dump version 18.6

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: alembic_version; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.alembic_version (
version_num character varying(32) NOT NULL
);

ALTER TABLE public.alembic_version OWNER TO postgres;

--
-- Name: attempts; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.attempts (
id uuid NOT NULL,
study_session_id uuid NOT NULL,
duration_ms integer NOT NULL,
accepted boolean NOT NULL,
weak boolean NOT NULL,
detected_patterns character varying[] NOT NULL,
created_at timestamp with time zone DEFAULT now() NOT NULL
);

ALTER TABLE public.attempts OWNER TO postgres;

--
-- Name: graphical_passwords; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.graphical_passwords (
id uuid NOT NULL,
user_id uuid NOT NULL,
image_id character varying(255) NOT NULL,
verifier text NOT NULL,
created_at timestamp with time zone DEFAULT now() NOT NULL,
updated_at timestamp with time zone DEFAULT now() NOT NULL,
is_active boolean NOT NULL
);

ALTER TABLE public.graphical_passwords OWNER TO postgres;

--
-- Name: study_sessions; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.study_sessions (
id uuid NOT NULL,
user_id uuid,
started_at timestamp with time zone NOT NULL,
completed_at timestamp with time zone,
duration_ms integer,
created_at timestamp with time zone DEFAULT now() NOT NULL
);

ALTER TABLE public.study_sessions OWNER TO postgres;

--
-- Name: users; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.users (
id uuid NOT NULL,
username character varying(100) NOT NULL,
password_hash character varying(255),
created_at timestamp with time zone DEFAULT now() NOT NULL,
updated_at timestamp with time zone DEFAULT now() NOT NULL,
is_active boolean NOT NULL,
email character varying(254)
);

ALTER TABLE public.users OWNER TO postgres;

--
-- Data for Name: alembic_version; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.alembic_version (version_num) FROM stdin;
0003_graphical_hash_backfill
\.

--
-- Data for Name: attempts; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.attempts (id, study_session_id, duration_ms, accepted, weak, detected_patterns, created_at) FROM stdin;
\.

--
-- Data for Name: graphical_passwords; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.graphical_passwords (id, user_id, image_id, verifier, created_at, updated_at, is_active) FROM stdin;
cc984fc3-ba35-481b-a8e8-bbb1fedb2165 1635c86e-acb7-4eba-b4f0-c917acdc4c77 coast-sunset $argon2id$v=19$m=19456,t=2,p=1$vUiwG0D8SBpGci2yZHTW6Q$UkeSXKu3B2roxqiU1M35E/rAFu/DS2kWmZasy9aOr5U	2026-09-28 13:35:29.920651-04	2026-09-28 13:35:29.920651-04	t
f865555a-27d9-4155-a4f1-52ea98d7fec6	5073e055-2c6f-4bb7-b878-71a7285aeff8	terracotta-house	$argon2id$v=19$m=19456,t=2,p=1$vhSTHEQJ/86FsNHi5OJWOw$JerKRVe9Ff7XrVMpajUrycNm6JBCH4zriPaPKWwPnFg	2026-09-28 13:46:17.272353-04	2026-09-28 13:46:17.272353-04	t
9d2a4286-92fb-4143-9161-e0f1680d5006	e7a4dd09-e910-462d-93f0-4425b7d4f4f3	desert-palms	$argon2id$v=19$m=19456,t=2,p=1$MGjeTkJtrVi2jJeR63U13w$f0INGZUO1h8sFmAQr+2jEu7O2AgvBr/XbVOwzxrM5dI	2026-09-28 14:50:35.194965-04	2026-09-28 14:50:35.194965-04	t
66cc7a9a-d0e6-49df-b3e0-a3ab66083087	b35c05e5-53c7-42a2-a687-4b2aa3c4c6c5	terracotta-house	$argon2id$v=19$m=19456,t=2,p=1$JPKBPzTsOrJQTcofM+rCfQ$yOVjbuyW21Tnf4zAVlH9fJXBBAxjOP8mnPcRffJgGjE 2026-09-30 11:12:36.512233-04 2026-09-30 11:12:36.512233-04 t
\.

--
-- Data for Name: study_sessions; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.study_sessions (id, user_id, started_at, completed_at, duration_ms, created_at) FROM stdin;
\.

--
-- Data for Name: users; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.users (id, username, password_hash, created_at, updated_at, is_active, email) FROM stdin;
1635c86e-acb7-4eba-b4f0-c917acdc4c77 liannis $argon2id$v=19$m=19456,t=2,p=1$vUiwG0D8SBpGci2yZHTW6Q$UkeSXKu3B2roxqiU1M35E/rAFu/DS2kWmZasy9aOr5U	2026-09-28 13:35:29.920651-04	2026-09-28 13:35:29.920651-04	t	liannis@gmail.com
5073e055-2c6f-4bb7-b878-71a7285aeff8	bibi	$argon2id$v=19$m=19456,t=2,p=1$vhSTHEQJ/86FsNHi5OJWOw$JerKRVe9Ff7XrVMpajUrycNm6JBCH4zriPaPKWwPnFg	2026-09-28 13:46:17.272353-04	2026-09-28 13:46:17.272353-04	t	bibi@gmail.com
e7a4dd09-e910-462d-93f0-4425b7d4f4f3	nini	$argon2id$v=19$m=19456,t=2,p=1$MGjeTkJtrVi2jJeR63U13w$f0INGZUO1h8sFmAQr+2jEu7O2AgvBr/XbVOwzxrM5dI	2026-09-28 14:50:35.194965-04	2026-09-28 14:50:35.194965-04	t	nini@gmail.com
b35c05e5-53c7-42a2-a687-4b2aa3c4c6c5	fvdsvd	$argon2id$v=19$m=19456,t=2,p=1$JPKBPzTsOrJQTcofM+rCfQ$yOVjbuyW21Tnf4zAVlH9fJXBBAxjOP8mnPcRffJgGjE 2026-09-30 11:12:36.512233-04 2026-09-30 11:12:36.512233-04 t dvs@gmail.com
\.

--
-- Name: alembic_version alembic_version_pkc; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.alembic_version
ADD CONSTRAINT alembic_version_pkc PRIMARY KEY (version_num);

--
-- Name: attempts attempts_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.attempts
ADD CONSTRAINT attempts_pkey PRIMARY KEY (id);

--
-- Name: graphical_passwords graphical_passwords_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.graphical_passwords
ADD CONSTRAINT graphical_passwords_pkey PRIMARY KEY (id);

--
-- Name: study_sessions study_sessions_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.study_sessions
ADD CONSTRAINT study_sessions_pkey PRIMARY KEY (id);

--
-- Name: users users_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.users
ADD CONSTRAINT users_pkey PRIMARY KEY (id);

--
-- Name: users users_username_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.users
ADD CONSTRAINT users_username_key UNIQUE (username);

--
-- Name: ix_attempts_study_session_id; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX ix_attempts_study_session_id ON public.attempts USING btree (study_session_id);

--
-- Name: ix_graphical_passwords_user_id; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX ix_graphical_passwords_user_id ON public.graphical_passwords USING btree (user_id);

--
-- Name: ix_study_sessions_user_id; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX ix_study_sessions_user_id ON public.study_sessions USING btree (user_id);

--
-- Name: ix_users_email; Type: INDEX; Schema: public; Owner: postgres
--

CREATE UNIQUE INDEX ix_users_email ON public.users USING btree (email);

--
-- Name: ix_users_username; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX ix_users_username ON public.users USING btree (username);

--
-- Name: attempts attempts_study_session_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.attempts
ADD CONSTRAINT attempts_study_session_id_fkey FOREIGN KEY (study_session_id) REFERENCES public.study_sessions(id) ON DELETE CASCADE;

--
-- Name: graphical_passwords graphical_passwords_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.graphical_passwords
ADD CONSTRAINT graphical_passwords_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id) ON DELETE CASCADE;

--
-- Name: study_sessions study_sessions_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.study_sessions
ADD CONSTRAINT study_sessions_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id) ON DELETE SET NULL;

--
-- PostgreSQL database dump complete
--

\unrestrict qOJvEuTceVQPLRJbbPq4ZEOQ9iKMX3DIRouvt9wX5fH3TzN7JzWJmKTmwP0v9Vx

================================================
FILE: docs/capitulo_3.zip
================================================
[Binary file]

================================================
FILE: docs/diagrama-casos-uso.puml
================================================
@startuml
left to right direction
skinparam packageStyle rectangle

actor "Visitante" as Visitante
actor "Usuario autenticado" as Usuario

rectangle "Sistema PassPoints" {
usecase "Crear cuenta" as CrearCuenta
usecase "Elegir imagen" as ElegirImagenRegistro
usecase "Definir secuencia\nde cinco puntos" as DefinirSecuencia
usecase "Confirmar secuencia\n(3 aciertos consecutivos)" as ConfirmarSecuencia
usecase "Cancelar registro" as CancelarRegistro

usecase "Iniciar sesión" as IniciarSesion
usecase "Elegir imagen de acceso" as ElegirImagenAcceso
usecase "Reproducir secuencia\nde cinco puntos" as ReproducirSecuencia

usecase "Analizar seguridad\nde una secuencia" as AnalizarSeguridad
usecase "Consultar perfil" as ConsultarPerfil
usecase "Consultar historial\nde repeticiones" as ConsultarHistorial
usecase "Cerrar sesión" as CerrarSesion
}

Visitante --> CrearCuenta
Visitante --> IniciarSesion
Visitante --> AnalizarSeguridad

CrearCuenta ..> ElegirImagenRegistro : <<include>>
CrearCuenta ..> DefinirSecuencia : <<include>>
CrearCuenta ..> ConfirmarSecuencia : <<include>>
CancelarRegistro ..> CrearCuenta : <<extend>>
Visitante --> CancelarRegistro

IniciarSesion ..> ElegirImagenAcceso : <<include>>
IniciarSesion ..> ReproducirSecuencia : <<include>>

Usuario --> ConsultarPerfil
Usuario --> ConsultarHistorial
Usuario --> CerrarSesion

note right of ConfirmarSecuencia
Un fallo reinicia la racha
de confirmaciones.
end note

note bottom of AnalizarSeguridad
El análisis puede usar uno o varios
métodos disponibles y muestra
patrones potencialmente débiles.
end note
@enduml

================================================
FILE: docs/capitulo_3/README.md
================================================

# Capturas para el capítulo 3

Las imágenes de `capturas/` se obtuvieron navegando la interfaz local de
PassPoints. Las secciones y pies siguientes son sugerencias; ajusta la
numeración a la estructura final de la tesis.

| Archivo                                 | Sección sugerida                                     | Pie de figura sugerido                                                                                                                                                                                                   |
| --------------------------------------- | ---------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `captura_02_seleccion.png`              | 3.1 Entorno de ejecución                             | **Figura 3.1.** Prototipo de PassPoints durante el registro, con cinco puntos seleccionados sobre el fondo «Forest trail» y sin datos personales.                                                                        |
| `captura_01_acceso.png`                 | 3.2 Pantalla de acceso                               | **Figura 3.2.** Pantalla inicial de PassPoints con las opciones de registro e inicio de sesión y los campos vacíos.                                                                                                      |
| `captura_03_respuesta_analisis.png`     | 3.3 Respuesta al análisis                            | **Figura 3.3.** Resultado visible del análisis de una selección de ejemplo sin patrones débiles detectados.                                                                                                              |
| `captura_03b_analisis_completo.png`     | 3.3 Respuesta al análisis                            | Captura de página completa que conserva el contexto de la interfaz y la respuesta anterior.                                                                                                                              |
| `captura_04_validacion_puntos.png`      | 3.4 Validación de selección                          | **Figura 3.4.** Mensaje de validación cuando se intenta colocar dos puntos demasiado próximos durante el registro.                                                                                                       |
| `captura_05_respuesta_patron_debil.png` | 3.5 Detección de patrones débiles                    | **Figura 3.5.** La interfaz muestra la advertencia de puntos agrupados devuelta por el análisis.                                                                                                                         |
| `captura_06_explicacion_patron.png`     | 3.5.1 Explicación al usuario                         | **Figura 3.6.** Diálogo con la explicación y recomendación asociadas al patrón agrupado.                                                                                                                                 |
| `captura_07_login.png`                  | 3.6 Inicio de sesión                                 | **Figura 3.7.** Formulario de inicio de sesión con imagen seleccionada y una secuencia de cinco puntos.                                                                                                                  |
| `captura_08_rechazo_acceso.png`         | 3.6.1 Rechazo de credenciales                        | **Figura 3.8.** Mensaje mostrado después de un intento de acceso con credenciales no registradas; la API respondió HTTP 401.                                                                                             |
| `error_puntos_duplicados.png`           | 3.4.1 Validación de solicitudes de análisis          | **Figura 3.9.** Respuesta HTTP 422 de `POST /api/v1/analysis` al enviar cinco puntos con dos coordenadas duplicadas.                                                                                                     |
| `error_colinealidad.png`                | 3.4.1 Validación de solicitudes de análisis          | **Figura 3.10.** Respuesta HTTP 400 de `POST /api/v1/analysis` al enviar cinco puntos distintos colineales; el cuerpo identifica el tipo `collinear_points`.                                                             |
| `swagger_api.png`                       | 3.2 Documentación de la API                          | **Figura 3.11.** Vista general de Swagger UI con las operaciones de análisis, salud y autenticación, y los esquemas disponibles.                                                                                         |
| `figura_3_12_pytest.png`                | 3.12 Verificación mediante pruebas automatizadas     | **Figura 3.12.** Ejecución completa de Pytest: 150 aprobadas, 0 omitidas, 0 fallidas y 4 advertencias.                                                                                                                   |
| `entorno_usabilidad_propuesto.png`      | 3.13 Procedimiento de ejecución (diseño del estudio) | **Figura 3.13.** Entorno digital propuesto para las tareas de registro y autenticación; el prototipo aparece en estado inicial, sin participantes ni datos personales. No representa una sesión de usabilidad ejecutada. |

## Alcance de las capturas

- Los análisis y las secuencias son demostraciones controladas para documentar
  el comportamiento del sistema; no son resultados de una prueba con
  participantes.
- El intento de inicio de sesión usó la dirección reservada
  `cap3-demo@example.test`, que no identifica a una persona. Solo se hizo una
  consulta de acceso; no se creó ni modificó una cuenta.
- La validación de puntos próximos se genera en la interfaz antes de enviar
  una petición al backend.
- La captura de error 401 muestra la respuesta real del backend y el mensaje
  correspondiente de la interfaz.
- Las capturas de puntos duplicados y colinealidad muestran respuestas reales
  del backend obtenidas desde Swagger UI. Se enviaron datos de prueba
  controlados, no datos de usuarios ni de participantes. La interfaz de
  selección puede impedir algunos casos localmente; por eso estas dos figuras
  documentan directamente la validación del endpoint de análisis.
- La Figura 3.13 documenta únicamente el prototipo en estado inicial como
  entorno digital previsto. No hubo participantes en esa captura ni debe
  presentarse como evidencia de una sesión realizada.

## Ejecución de pruebas

La suite se ejecuta desde la raíz del proyecto con:

    .venv/bin/pytest -q --tb=short

Resultado de la ejecución capturada: **150 passed, 0 skipped, 0 failed**,
con cuatro advertencias de deprecación de dependencias/configuración. El
resumen del capítulo debe usar estos valores actuales, no 44 aprobadas y 7
omitidas.

================================================
FILE: docs/figuras/README.md
================================================

# Figuras de PassPoints para el capítulo 2

Las imágenes 01–03 y 09–11 se obtuvieron de los recursos y la interfaz reales
del proyecto. Las figuras geométricas se contrastaron con las respuestas del
endpoint `POST /api/v1/analysis` y las funciones del backend.

**Nota metodológica:** las selecciones de las figuras 03–11 son ejemplos
controlados creados para explicar el método. No corresponden a participantes ni
deben presentarse como resultados de un experimento con usuarios.

## Figuras listas para insertar

| Archivo                               | Sección sugerida del capítulo 2        | Pie de figura sugerido                                                                                                                                                    |
| ------------------------------------- | -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `figura_01_catalogo_fondos.png`       | 2.1 Recursos visuales de PassPoints    | **Figura 2.1.** Catálogo de los 21 fondos SVG disponibles en PassPoints-API. Fuente: `frontend/assets/images/`.                                                           |
| `figura_02_fondo.png`                 | 2.1.1 Fondo seleccionado               | **Figura 2.2.** Fondo «Forest trail» del catálogo de imágenes incluido en PassPoints-API. Fuente: recurso `frontend/assets/images/forest-trail.svg`.                      |
| `figura_03_interfaz_seleccion.png`    | 2.2 Selección de la contraseña gráfica | **Figura 2.3.** Interfaz de PassPoints con cinco puntos seleccionados sobre el fondo «Forest trail». La selección es ilustrativa y no corresponde a datos experimentales. |
| `figura_04_delaunay.png`              | 2.3 Triangulación de Delaunay          | **Figura 2.4.** Triangulación de Delaunay generada por el endpoint de análisis para la selección ilustrativa de cinco puntos.                                             |
| `figura_05_angulos.png`               | 2.3.1 Análisis angular                 | **Figura 2.5.** Ángulos interiores, en grados, de los triángulos de Delaunay; calculados mediante las funciones geométricas del backend.                                  |
| `figura_06_envolvente_convexa.png`    | 2.4 Envolvente convexa                 | **Figura 2.6.** Envolvente convexa de los cinco puntos de la selección ilustrativa.                                                                                       |
| `figura_07_distancias.png`            | 2.5 Distancias euclidianas             | **Figura 2.7.** Distancias euclidianas entre los diez pares de puntos de la selección, expresadas en píxeles.                                                             |
| `figura_08_sistema_coordenadas.png`   | 2.2.1 Coordenadas de la imagen         | **Figura 2.8.** Sistema de coordenadas de la imagen de 1920 × 1080 píxeles, con origen en la esquina superior izquierda y coordenadas de una selección de referencia.     |
| `figura_09_distribucion_agrupada.png` | 2.6 Ejemplo de selección agrupada      | **Figura 2.9.** Cinco puntos próximos sobre el fondo «Forest trail». La respuesta del análisis clasificó la selección como agrupada.                                      |
| `figura_10_distribucion_lineal.png`   | 2.6 Ejemplo de selección lineal        | **Figura 2.10.** Cinco puntos aproximadamente alineados sobre el fondo «Forest trail». La respuesta del análisis clasificó la selección como patrón Line.                 |
| `figura_11_distribucion_regular.png`  | 2.6 Ejemplo de selección regular       | **Figura 2.11.** Cinco puntos distribuidos en una cuadrícula sobre el fondo «Forest trail». La respuesta del análisis clasificó la selección como regular.                |

Las secciones son sugerencias; ajusta su numeración a los encabezados reales de
tu capítulo. Las figuras no llevan el pie incrustado, para que puedas añadirlo
con el formato de tu documento.

## Recursos y reproducibilidad

- Los 21 fondos del catálogo son SVG y están en `frontend/assets/images/`.
- `figura_01_catalogo_fondos.png` reúne los 21 fondos del catálogo.
- `figura_02_fondo.png` es una copia renderizada del SVG usado en la interfaz;
  el original se conserva sin cambios.
- `figura_03_interfaz_seleccion.png` es una captura de la interfaz web real con
  cinco puntos seleccionados.
- `figura_08_sistema_coordenadas.png` muestra la cuadrícula de coordenadas y
  los valores de la selección regular devuelta por la interfaz.
- Las figuras `figura_09_distribucion_agrupada.png`,
  `figura_10_distribucion_lineal.png` y
  `figura_11_distribucion_regular.png` son capturas de la interfaz real sobre
  el mismo fondo del catálogo.
- `seleccion_capitulo_2_analisis.json` contiene la respuesta JSON real del
  backend para la selección ilustrativa.
- `seleccion_agrupada_analisis.json`,
  `seleccion_lineal_analisis.json` y `seleccion_regular_analisis.json` guardan
  las respuestas del backend para las selecciones de las figuras 09–11.
- `generar_figuras_capitulo_2.py` genera las figuras 04–08 y verifica que los
  ángulos, perímetros y patrones coincidan con esas respuestas. Ejecútalo desde
  la raíz con el entorno del proyecto:

      .venv/bin/python -m docs.figuras.generar_figuras_capitulo_2

Las respuestas guardadas confirman las aristas de Delaunay, los ángulos,
perímetros y las clasificaciones comunicadas en los pies de figura. Para una
investigación con participantes, sustituye estos ejemplos controlados por
selecciones recopiladas con el protocolo aprobado; no los presentes como
evidencia experimental.

## Herramientas anteriores

`01_listar_imagenes.py` lista los archivos raster y SVG del proyecto.
`02_extraer_fondo.py` copia imágenes raster compatibles con Pillow como
`fondo_extraido.png`.
`03_dibujar_puntos.py` permite dibujar los puntos de un JSON con la propiedad
`points` sobre un fondo raster y guarda el resultado como `puntos_dibujados.png`.

================================================
FILE: docs/figuras/01_listar_imagenes.py
================================================
from pathlib import Path

ROOT = Path(**file**).resolve().parents[2]

EXTENSIONS = {".png", ".jpg", ".jpeg", ".webp", ".bmp", ".svg"}
EXCLUDED = {
".git",
"**pycache**",
".kilo",
"node_modules",
".venv",
"venv",
"site-packages",
}

print("\nIMÁGENES ENCONTRADAS EN EL PROYECTO\n")

found = []

for path in ROOT.rglob("\*"):
if not path.is_file():
continue

    if any(part in EXCLUDED for part in path.parts):
        continue

    if path.suffix.lower() in EXTENSIONS:
        found.append(path)

for index, path in enumerate(sorted(found), start=1):
print(f"{index:03d}. {path.relative_to(ROOT)}")

print(f"\nTotal: {len(found)} imágenes")

================================================
FILE: docs/figuras/02_extraer_fondo.py
================================================
from pathlib import Path
import sys

from PIL import Image

ROOT = Path(**file**).resolve().parents[2]
OUTPUT = ROOT / "docs" / "figuras" / "fondo_extraido.png"
EXTENSIONS = {".png", ".jpg", ".jpeg", ".webp", ".bmp"}

if len(sys.argv) < 2:
print("Uso:")
print("python docs/figuras/02_extraer_fondo.py ruta/de/la/imagen")
sys.exit(1)

source = (ROOT / sys.argv[1]).resolve()

if not source.is_file():
raise FileNotFoundError(f"No existe la imagen: {source}")

if source.suffix.lower() not in EXTENSIONS:
raise ValueError("El archivo indicado no es una imagen compatible.")

OUTPUT.parent.mkdir(parents=True, exist_ok=True)

with Image.open(source) as image:
image.convert("RGB").save(OUTPUT, quality=95)

print(f"Imagen original: {source}")
print(f"Copia creada: {OUTPUT}")

================================================
FILE: docs/figuras/03_dibujar_puntos.py
================================================
from pathlib import Path
import json
import sys

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(**file**).resolve().parents[2]
BACKGROUND = ROOT / "docs" / "figuras" / "figura_02_fondo.png"
OUTPUT = ROOT / "docs" / "figuras" / "puntos_dibujados.png"

if len(sys.argv) != 2:
print("Uso: python docs/figuras/03_dibujar_puntos.py puntos.json")
sys.exit(1)

points_file = (ROOT / sys.argv[1]).resolve()

if not BACKGROUND.is_file():
raise FileNotFoundError("Primero debes ejecutar 02_extraer_fondo.py")

if not points_file.is_file():
raise FileNotFoundError(f"No existe el archivo de puntos: {points_file}")

with points_file.open("r", encoding="utf-8") as file:
data = json.load(file)

points = data["points"]

if len(points) != 5:
raise ValueError("Se requieren exactamente cinco puntos.")

coordinates = [(float(point["x"]), float(point["y"])) for point in points]

image = Image.open(BACKGROUND).convert("RGB")
for x, y in coordinates:
if not 0 <= x < image.width or not 0 <= y < image.height:
raise ValueError(
f"El punto ({x}, {y}) está fuera del fondo "
f"de {image.width}x{image.height} píxeles."
)

draw = ImageDraw.Draw(image)

try:
font = ImageFont.truetype("DejaVuSans.ttf", 20)
except OSError:
font = ImageFont.load_default()

radius = max(7, image.width // 150)

for index, (x, y) in enumerate(coordinates, start=1):
draw.ellipse(
(x - radius, y - radius, x + radius, y + radius),
fill="red",
outline="white",
width=2,
)
draw.text((x + radius + 4, y - radius), f"P{index}", fill="white", font=font)

OUTPUT.parent.mkdir(parents=True, exist_ok=True)
image.save(OUTPUT)
print(f"Figura creada: {OUTPUT}")

================================================
FILE: docs/figuras/figura_01_coordenadas.py
================================================
import matplotlib.pyplot as plt

WIDTH = 1000
HEIGHT = 700
points = [
(120, 180),
(350, 230),
(560, 140),
(760, 300),
(860, 520),
]

fig, ax = plt.subplots(figsize=(8, 5.5))
ax.set_xlim(0, WIDTH)
ax.set_ylim(0, HEIGHT)
ax.set_aspect("equal")

# Borde que representa la imagen

ax.plot(
[0, WIDTH, WIDTH, 0, 0],
[0, 0, HEIGHT, HEIGHT, 0],
color="black",
linewidth=1.2,
)

# Dibujar puntos

for i, (x, y) in enumerate(points, start=1):
ax.scatter(x, y, s=100, zorder=3, color="tab:blue")
ax.annotate(
f"P{i} ({x}, {y})",
(x, y),
xytext=(8, -15),
textcoords="offset points",
fontsize=9,
)

# Ejes y etiquetas

ax.set_xlabel("Coordenada X (píxeles)")
ax.set_ylabel("Coordenada Y (píxeles)")
ax.set_title("Sistema de coordenadas y selección de puntos PassPoints")

ax.grid(True, linestyle="--", alpha=0.4)

# Indicar el origen

ax.annotate(
"Origen (0, 0)",
xy=(0, 0),
xytext=(30, 30),
textcoords="offset points",
arrowprops={"arrowstyle": "->"},
)

plt.tight_layout()
plt.savefig(
"docs/figuras/figura_01_coordenadas.png",
dpi=300,
bbox_inches="tight",
)
plt.savefig(
"docs/figuras/figura_01_coordenadas.svg",
bbox_inches="tight",
)

plt.show()

================================================
FILE: docs/figuras/figura_cap2.zip
================================================
[Binary file]

================================================
FILE: docs/figuras/generar_figuras_capitulo_2.py
================================================
import json
import importlib.util
from math import hypot
from pathlib import Path
import sys

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(**file**).resolve().parents[2]
if str(ROOT) not in sys.path:
sys.path.insert(0, str(ROOT))

from app.domain.point import Point
from app.domain.triangle import Triangle
from app.geometry.delaunay.triangulator import triangulate
from app.geometry.distance.matrix import distance_matrix
from app.geometry.triangle.angles import triangle_angles_degrees
from app.geometry.triangle.perimeter import average_delaunay_perimeter

\_hull_spec = importlib.util.spec_from_file_location(
"passpoints_convex_hull",
ROOT
/ "app"
/ "application"
/ "analysis"
/ "methods"
/ "mean_distance_convex_hull"
/ "convex_hull.py",
)
if \_hull_spec is None or \_hull_spec.loader is None:
raise ImportError("No se pudo cargar la función de envolvente del backend.")
\_hull_module = importlib.util.module_from_spec(\_hull_spec)
\_hull_spec.loader.exec_module(\_hull_module)
convex_hull = \_hull_module.convex_hull

FIGURES = ROOT / "docs" / "figuras"
BACKGROUND = FIGURES / "figura_02_fondo.png"
ANALYSIS = FIGURES / "seleccion_capitulo_2_analisis.json"
WIDTH = 1920
HEIGHT = 1080

COLORS = {
"teal": (0, 174, 170, 230),
"yellow": (255, 219, 92, 245),
"orange": (255, 111, 77, 245),
"white": (255, 255, 255, 255),
"dark": (17, 35, 40, 235),
"point": (255, 237, 96, 255),
}

def load_font(size: int, bold: bool = False) -> ImageFont.FreeTypeFont:
filename = "DejaVuSans-Bold.ttf" if bold else "DejaVuSans.ttf"
return ImageFont.truetype(filename, size)

def create_canvas(title: str, subtitle: str) -> tuple[Image.Image, ImageDraw.ImageDraw]:
if not BACKGROUND.is_file():
raise FileNotFoundError(f"No existe el fondo preparado: {BACKGROUND}")

    image = Image.open(BACKGROUND).convert("RGBA")
    if image.size != (WIDTH, HEIGHT):
        raise ValueError(
            f"El fondo debe medir {WIDTH}x{HEIGHT}, no {image.width}x{image.height}."
        )

    draw = ImageDraw.Draw(image, "RGBA")
    draw.rounded_rectangle((40, 35, 1115, 154), radius=22, fill=COLORS["dark"])
    draw.text((70, 53), "PASSPOINTS  /  FIGURA METODOLÓGICA", font=load_font(21, True), fill=COLORS["yellow"])
    draw.text((70, 84), title, font=load_font(38, True), fill=COLORS["white"])
    draw.text((70, 130), subtitle, font=load_font(20), fill=COLORS["white"])
    draw.rounded_rectangle(
        (40, HEIGHT - 66, 790, HEIGHT - 24),
        radius=14,
        fill=COLORS["dark"],
    )
    draw.text(
        (58, HEIGHT - 58),
        "Secuencia ilustrativa; no representa resultados experimentales.",
        font=load_font(17),
        fill=COLORS["white"],
    )
    return image, draw

def draw_points(draw: ImageDraw.ImageDraw, points: list[Point]) -> None:
for index, point in enumerate(points, start=1):
x, y = point.x, point.y
draw.ellipse(
(x - 16, y - 16, x + 16, y + 16),
fill=COLORS["point"],
outline=COLORS["white"],
width=5,
)
label_x = x + 22 if x < WIDTH - 140 else x - 82
label_y = y - 38 if y > 115 else y + 24
draw.rounded_rectangle(
(label_x - 8, label_y - 4, label_x + 57, label_y + 34),
radius=9,
fill=COLORS["dark"],
)
draw.text(
(label_x, label_y),
f"P{index}",
font=load_font(23, True),
fill=COLORS["white"],
)

def save(image: Image.Image, filename: str) -> None:
image.convert("RGB").save(FIGURES / filename, quality=95)

def load_analysis(path: Path) -> tuple[dict, list[Point], list[Triangle]]:
with path.open(encoding="utf-8") as file:
response = json.load(file)

    points = [
        Point(float(point["x"]), float(point["y"]))
        for point in response["points"]
    ]
    triangles = [
        Triangle(
            tuple(
                Point(float(point["x"]), float(point["y"]))
                for point in item["vertices"]
            )
        )
        for item in response["triangles"]
    ]
    if len(points) != 5:
        raise ValueError(f"{path.name} debe contener exactamente cinco puntos.")

    point_set = set(points)
    if any(vertex not in point_set for triangle in triangles for vertex in triangle.vertices):
        raise ValueError(f"{path.name} contiene triángulos con vértices no seleccionados.")

    return response, points, triangles

def verify_analysis(response: dict, triangles: list[Triangle], path: Path) -> None:
points = [Point(float(point["x"]), float(point["y"])) for point in response["points"]]
api_triangle_sets = {frozenset(triangle.vertices) for triangle in triangles}
backend_triangle_sets = {
frozenset(triangle.vertices) for triangle in triangulate(points).triangles
}
if api_triangle_sets != backend_triangle_sets:
raise ValueError(f"La triangulación no coincide con el backend en {path.name}.")

    average_max_angle = sum(
        max(triangle_angles_degrees(triangle)) for triangle in triangles
    ) / len(triangles)
    if abs(average_max_angle - response["average_max_angle"]) > 1e-8:
        raise ValueError(
            f"Los ángulos calculados no coinciden con {path.name}: "
            f"{average_max_angle} != {response['average_max_angle']}."
        )

    average_perimeter = average_delaunay_perimeter(tuple(triangles))
    if abs(average_perimeter - response["average_perimeter"]) > 1e-8:
        raise ValueError(
            f"Los perímetros calculados no coinciden con {path.name}: "
            f"{average_perimeter} != {response['average_perimeter']}."
        )

def create_coordinate_figure(points: list[Point]) -> None:
image = Image.open(BACKGROUND).convert("RGBA")
grid = Image.new("RGBA", image.size, (0, 0, 0, 0))
grid_draw = ImageDraw.Draw(grid)

    x_ticks = [0, 480, 960, 1440, WIDTH]
    y_ticks = [0, 270, 540, 810, HEIGHT]
    for x in x_ticks:
        grid_draw.line((x, 0, x, HEIGHT), fill=(255, 255, 255, 135), width=3)
    for y in y_ticks:
        grid_draw.line((0, y, WIDTH, y), fill=(255, 255, 255, 135), width=3)
    image = Image.alpha_composite(image, grid)
    draw = ImageDraw.Draw(image, "RGBA")

    draw.rounded_rectangle((40, 35, 1150, 158), radius=22, fill=COLORS["dark"])
    draw.text((70, 50), "PASSPOINTS  /  REFERENCIA ESPACIAL", font=load_font(21, True), fill=COLORS["yellow"])
    draw.text((70, 79), "Sistema de coordenadas de la imagen", font=load_font(37, True), fill=COLORS["white"])
    draw.text((70, 125), "1920 x 1080 píxeles · origen arriba a la izquierda", font=load_font(20), fill=COLORS["white"])

    for x in x_ticks:
        label = f"{x}"
        label_x = min(max(x - 34, 8), WIDTH - 90)
        draw.rounded_rectangle(
            (label_x, 169, label_x + 78, 205),
            radius=8,
            fill=COLORS["dark"],
        )
        draw.text((label_x + 8, 174), label, font=load_font(19, True), fill=COLORS["white"])

    for y in y_ticks:
        label_y = min(max(y - 18, 8), HEIGHT - 40)
        draw.rounded_rectangle((10, label_y, 82, label_y + 36), radius=8, fill=COLORS["dark"])
        draw.text((20, label_y + 5), f"{y}", font=load_font(18, True), fill=COLORS["white"])

    for index, point in enumerate(points, start=1):
        x, y = point.x, point.y
        draw.ellipse(
            (x - 15, y - 15, x + 15, y + 15),
            fill=COLORS["point"],
            outline=COLORS["white"],
            width=5,
        )
        label = f"P{index} ({x:.0f}, {y:.0f})"
        label_x = x + 22 if x < WIDTH - 260 else x - 210
        label_y = y - 39 if y > 235 else y + 23
        box = draw.textbbox((0, 0), label, font=load_font(19, True))
        label_width = box[2] - box[0]
        draw.rounded_rectangle(
            (label_x - 8, label_y - 4, label_x + label_width + 10, label_y + 34),
            radius=8,
            fill=COLORS["dark"],
        )
        draw.text((label_x, label_y), label, font=load_font(19, True), fill=COLORS["white"])

    draw.rounded_rectangle(
        (840, HEIGHT - 68, 1880, HEIGHT - 20),
        radius=14,
        fill=COLORS["dark"],
    )
    draw.text(
        (858, HEIGHT - 57),
        "X crece a la derecha · Y hacia abajo · origen (0, 0).",
        font=load_font(20),
        fill=COLORS["white"],
    )
    save(image, "figura_08_sistema_coordenadas.png")

def main() -> None:
if not ANALYSIS.is_file():
raise FileNotFoundError(f"No existe la respuesta de análisis: {ANALYSIS}")

    response, points, triangles = load_analysis(ANALYSIS)
    verify_analysis(response, triangles, ANALYSIS)

    image, draw = create_canvas(
        "Triangulación de Delaunay",
        "Malla de triángulos devuelta por el endpoint de análisis.",
    )
    overlay = Image.new("RGBA", image.size, (0, 0, 0, 0))
    overlay_draw = ImageDraw.Draw(overlay)
    for index, triangle in enumerate(triangles, start=1):
        vertices = [(point.x, point.y) for point in triangle.vertices]
        overlay_draw.polygon(vertices, fill=(0, 174, 170, 72))
    image = Image.alpha_composite(image, overlay)
    draw = ImageDraw.Draw(image, "RGBA")
    for index, triangle in enumerate(triangles, start=1):
        vertices = [(point.x, point.y) for point in triangle.vertices]
        draw.line(vertices + [vertices[0]], fill=COLORS["teal"], width=8, joint="curve")
        center = (
            sum(point[0] for point in vertices) / 3,
            sum(point[1] for point in vertices) / 3,
        )
        draw.ellipse(
            (center[0] - 25, center[1] - 25, center[0] + 25, center[1] + 25),
            fill=COLORS["dark"],
        )
        draw.text(
            (center[0] - 19, center[1] - 17),
            f"T{index}",
            font=load_font(20, True),
            fill=COLORS["white"],
        )
    draw_points(draw, points)
    save(image, "figura_04_delaunay.png")

    image, draw = create_canvas(
        "Ángulos interiores de los triángulos",
        "Valores calculados con la función geométrica del backend (grados).",
    )
    angle_label_counts: dict[tuple[float, float], int] = {}
    for triangle in triangles:
        vertices = [(point.x, point.y) for point in triangle.vertices]
        draw.line(vertices + [vertices[0]], fill=COLORS["yellow"], width=7, joint="curve")
        angles = triangle_angles_degrees(triangle)
        for vertex_index, vertex in enumerate(triangle.vertices):
            first = triangle.vertices[(vertex_index + 1) % 3]
            second = triangle.vertices[(vertex_index + 2) % 3]
            first_length = hypot(first.x - vertex.x, first.y - vertex.y)
            second_length = hypot(second.x - vertex.x, second.y - vertex.y)
            direction_x = (first.x - vertex.x) / first_length + (second.x - vertex.x) / second_length
            direction_y = (first.y - vertex.y) / first_length + (second.y - vertex.y) / second_length
            direction_length = hypot(direction_x, direction_y) or 1
            vertex_key = (vertex.x, vertex.y)
            label_radius = 84 + 78 * angle_label_counts.get(vertex_key, 0)
            angle_label_counts[vertex_key] = angle_label_counts.get(vertex_key, 0) + 1
            label_x = vertex.x + direction_x / direction_length * label_radius
            label_y = vertex.y + direction_y / direction_length * label_radius
            text = f"{angles[vertex_index]:.1f}°"
            box = draw.textbbox((0, 0), text, font=load_font(22, True))
            label_width = box[2] - box[0]
            label_height = box[3] - box[1]
            draw.rounded_rectangle(
                (
                    label_x - label_width / 2 - 9,
                    label_y - label_height / 2 - 7,
                    label_x + label_width / 2 + 9,
                    label_y + label_height / 2 + 7,
                ),
                radius=9,
                fill=COLORS["dark"],
            )
            draw.text(
                (label_x - label_width / 2, label_y - label_height / 2 - 3),
                text,
                font=load_font(22, True),
                fill=COLORS["white"],
            )
    draw_points(draw, points)
    save(image, "figura_05_angulos.png")

    hull = convex_hull([(point.x, point.y) for point in points])
    image, draw = create_canvas(
        "Envolvente convexa",
        "Polígono mínimo que contiene la selección de cinco puntos.",
    )
    if len(hull) >= 3:
        overlay = Image.new("RGBA", image.size, (0, 0, 0, 0))
        ImageDraw.Draw(overlay).polygon(hull, fill=(255, 111, 77, 75))
        image = Image.alpha_composite(image, overlay)
        draw = ImageDraw.Draw(image, "RGBA")
        draw.line(hull + [hull[0]], fill=COLORS["orange"], width=9, joint="curve")
    draw_points(draw, points)
    save(image, "figura_06_envolvente_convexa.png")

    matrix = distance_matrix(points)
    image, draw = create_canvas(
        "Distancias euclidianas entre puntos",
        "Se muestran los diez pares no ordenados; unidades en píxeles.",
    )
    for first_index in range(len(points)):
        for second_index in range(first_index + 1, len(points)):
            first = points[first_index]
            second = points[second_index]
            draw.line(
                (first.x, first.y, second.x, second.y),
                fill=(0, 174, 170, 150),
                width=4,
            )
    draw_points(draw, points)

    panel = (1390, 205, 1870, 844)
    draw.rounded_rectangle(panel, radius=24, fill=COLORS["dark"])
    draw.text((1430, 232), "Pares y distancias", font=load_font(27, True), fill=COLORS["yellow"])
    row_y = 292
    for first_index in range(len(points)):
        for second_index in range(first_index + 1, len(points)):
            pair = f"P{first_index + 1} - P{second_index + 1}"
            value = matrix[first_index][second_index]
            draw.text((1430, row_y), pair, font=load_font(21, True), fill=COLORS["white"])
            draw.text(
                (1665, row_y),
                f"{value:,.1f} px",
                font=load_font(21),
                fill=COLORS["white"],
            )
            row_y += 49
    save(image, "figura_07_distancias.png")

    _, coordinate_points, _ = load_analysis(
        FIGURES / "seleccion_regular_analisis.json"
    )
    create_coordinate_figure(coordinate_points)

    expected_pattern_ids = {
        "seleccion_agrupada_analisis.json": "clustered",
        "seleccion_lineal_analisis.json": "linear",
        "seleccion_regular_analisis.json": "regular",
    }
    for filename, expected_pattern_id in expected_pattern_ids.items():
        pattern_response, _, pattern_triangles = load_analysis(FIGURES / filename)
        verify_analysis(pattern_response, pattern_triangles, FIGURES / filename)
        detected_ids = {
            detail["pattern_id"]
            for detail in pattern_response["security"]["pattern_details"]
        }
        if expected_pattern_id not in detected_ids:
            raise ValueError(
                f"El backend no confirmó {expected_pattern_id} en {filename}."
            )

    print("Figuras creadas: 04–08; respuestas y geometrías verificadas.")
    print(f"Ángulo máximo medio informado por API: {response.get('average_max_angle')}")

if **name** == "**main**":
main()

================================================
FILE: docs/figuras/seleccion_agrupada_analisis.json
================================================
{"points":[{"x":882.9431438127091,"y":483.4649776453055},{"x":960.0,"y":483.4649776453055},{"x":1033.8461538461538,"y":496.34128166915053},{"x":882.9431438127091,"y":570.3800298062592},{"x":1033.8461538461538,"y":570.3800298062592}],"triangles":[{"vertices":[{"x":960.0,"y":483.4649776453055},{"x":882.9431438127091,"y":570.3800298062592},{"x":882.9431438127091,"y":483.4649776453055}]},{"vertices":[{"x":1033.8461538461538,"y":570.3800298062592},{"x":960.0,"y":483.4649776453055},{"x":1033.8461538461538,"y":496.34128166915053}]},{"vertices":[{"x":960.0,"y":483.4649776453055},{"x":1033.8461538461538,"y":570.3800298062592},{"x":882.9431438127091,"y":570.3800298062592}]}],"average_perimeter":308.0949037429536,"average_max_angle":90.600967584408,"perimeter_test":{"statistic":-5.007301143158123,"critical_value":1.9599639845400536,"alpha":0.05,"reject_null":true,"applicable":true},"angle_test":{"average_max_angle":90.600967584408,"statistic":-1.232501884627442,"critical_value":1.6448536269514715,"alpha":0.05,"reject_null":false,"applicable":true},"security":{"is_weak":true,"level":"Baja","patterns":["Patrón agrupado"],"title":"Contraseña no segura","explanation":"Los puntos seleccionados presentan características compatibles con Patrón agrupado. La decisión se basa en que el test de perímetros rechazó H0 (Z=-5.01).","pattern_details":[{"pattern_id":"clustered","methods":["delaunay_statistical"]}]}}

================================================
FILE: docs/figuras/seleccion_capitulo_2_analisis.json
================================================
{"points":[{"x":268.8,"y":291.6},{"x":672.0,"y":777.6},{"x":1017.6,"y":302.4},{"x":1382.4,"y":734.4},{"x":1670.4,"y":453.6}],"triangles":[{"vertices":[{"x":1017.6,"y":302.4},{"x":672.0,"y":777.6},{"x":268.8,"y":291.6}]},{"vertices":[{"x":1382.4,"y":734.4},{"x":1017.6,"y":302.4},{"x":1670.4,"y":453.6}]},{"vertices":[{"x":1017.6,"y":302.4},{"x":1382.4,"y":734.4},{"x":672.0,"y":777.6}]}],"average_perimeter":1823.4661724916423,"average_max_angle":79.2728483317581,"perimeter_test":{"statistic":-0.45332596405510606,"critical_value":1.9599639845400536,"alpha":0.05,"reject_null":false,"applicable":true},"angle_test":{"average_max_angle":79.2728483317581,"statistic":-1.8911134690838314,"critical_value":1.6448536269514715,"alpha":0.05,"reject_null":false,"applicable":true},"security":{"is_weak":false,"level":"Alta","patterns":[],"title":"Contraseña sin patrón débil detectado","explanation":"No se detectó un patrón geométrico no aleatorio con los criterios utilizados por el análisis.","pattern_details":[]}}

================================================
FILE: docs/figuras/seleccion_lineal_analisis.json
================================================
{"points":[{"x":285.75250836120404,"y":528.532041728763},{"x":622.876254180602,"y":544.6274217585693},{"x":960.0,"y":531.7511177347243},{"x":1293.9130434782608,"y":544.6274217585693},{"x":1631.0367892976587,"y":528.532041728763}],"triangles":[{"vertices":[{"x":1631.0367892976587,"y":528.532041728763},{"x":960.0,"y":531.7511177347243},{"x":285.75250836120404,"y":528.532041728763}]},{"vertices":[{"x":960.0,"y":531.7511177347243},{"x":622.876254180602,"y":544.6274217585693},{"x":285.75250836120404,"y":528.532041728763}]},{"vertices":[{"x":1293.9130434782608,"y":544.6274217585693},{"x":960.0,"y":531.7511177347243},{"x":1631.0367892976587,"y":528.532041728763}]},{"vertices":[{"x":960.0,"y":531.7511177347243},{"x":1293.9130434782608,"y":544.6274217585693},{"x":622.876254180602,"y":544.6274217585693}]}],"average_perimeter":1681.2493743233708,"average_max_angle":176.29836290427917,"perimeter_test":{"statistic":-0.7489339207202327,"critical_value":1.9599639845400536,"alpha":0.05,"reject_null":false,"applicable":true},"angle_test":{"average_max_angle":176.29836290427917,"statistic":3.7499048200162313,"critical_value":1.6448536269514715,"alpha":0.05,"reject_null":true,"applicable":true},"security":{"is_weak":true,"level":"Media","patterns":["Patrón Line"],"title":"Contraseña no segura","explanation":"Los puntos seleccionados presentan características compatibles con Patrón Line. La decisión se basa en que el test de ángulos rechazó H0 (Z=3.75).","pattern_details":[{"pattern_id":"linear","methods":["delaunay_statistical"]}]}}

================================================
FILE: docs/figuras/seleccion_regular_analisis.json
================================================
{"points":[{"x":398.12709030100336,"y":299.97764530551416},{"x":699.9331103678929,"y":299.97764530551416},{"x":998.5284280936455,"y":299.97764530551416},{"x":699.9331103678929,"y":599.3517138599105},{"x":998.5284280936455,"y":599.3517138599105}],"triangles":[{"vertices":[{"x":699.9331103678929,"y":299.97764530551416},{"x":699.9331103678929,"y":599.3517138599105},{"x":398.12709030100336,"y":299.97764530551416}]},{"vertices":[{"x":699.9331103678929,"y":299.97764530551416},{"x":998.5284280936455,"y":599.3517138599105},{"x":699.9331103678929,"y":599.3517138599105}]},{"vertices":[{"x":998.5284280936455,"y":599.3517138599105},{"x":699.9331103678929,"y":299.97764530551416},{"x":998.5284280936455,"y":299.97764530551416}]}],"average_perimeter":1022.6259966303229,"average_max_angle":90.0,"perimeter_test":{"statistic":-2.2590805123640108,"critical_value":1.9599639845400536,"alpha":0.05,"reject_null":true,"applicable":true},"angle_test":{"average_max_angle":90.0,"statistic":-1.267441860465116,"critical_value":1.6448536269514715,"alpha":0.05,"reject_null":false,"applicable":true},"security":{"is_weak":true,"level":"Media","patterns":["Patrón regular"],"title":"Contraseña no segura","explanation":"Los puntos seleccionados presentan características compatibles con Patrón regular. La decisión se basa en que el test de perímetros rechazó H0 (Z=-2.26).","pattern_details":[{"pattern_id":"regular","methods":["delaunay_statistical"]}]}}

================================================
FILE: frontend/index.html
================================================

<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="theme-color" content="#f7f5f2" />
    <meta
      name="description"
      content="Passpoints, secure graphical authentication."
    />
    <title>Passpoints | Secure graphical authentication</title>
    <link rel="stylesheet" href="css/style.css" />
    <link rel="stylesheet" href="css/auth.css?v=13" />
    <link rel="stylesheet" href="css/home.css" />
    <link rel="stylesheet" href="css/account.css" />
  </head>
  <body>
    <div class="page-background" aria-hidden="true">
      <span class="background-shape shape-one"></span>
      <span class="background-shape shape-two"></span>
      <span class="background-shape shape-three"></span>
    </div>

    <div class="app-shell">
      <header class="site-header">
        <a href="#auth-view" class="brand" aria-label="Passpoints, home">
          <span class="brand-symbol" aria-hidden="true"
            ><i></i><i></i><i></i><i></i><i></i
          ></span>
          <span class="brand-name">passpoints</span>
        </a>
        <div class="header-actions">
          <span class="header-description" data-i18n="headerSubtitle">
            Secure graphical authentication
          </span>
          <button
            id="language-toggle"
            class="language-toggle"
            type="button"
            aria-label="Switch language"
            title="Cambiar idioma"
          >
            ES
          </button>
          <input
            id="theme-switch"
            class="theme-switch"
            type="checkbox"
            aria-label="Use dark mode"
          />
          <label
            id="theme-toggle"
            class="theme-toggle"
            for="theme-switch"
            title="Change theme"
            aria-label="Switch to dark mode"
          >
            <span class="theme-icon" aria-hidden="true">☾</span>
          </label>
        </div>
      </header>

      <main id="app" aria-live="polite">
        <section
          id="auth-view"
          class="auth-view"
          aria-label="Authentication"
          data-view="auth"
        ></section>
        <section
          id="home-view"
          class="home-view"
          aria-label="Home"
          data-view="home"
          hidden
        ></section>
      </main>

      <footer class="site-footer">
        <span>PASSPOINTS</span>
        <span data-i18n="footerSubtitle"
          >Project for secure graphical authentication</span
        >
      </footer>
    </div>

    <script src="js/api.js?v=12"></script>
    <script src="js/image-selector.js?v=11"></script>
    <script src="js/point-selector.js?v=13"></script>
    <script src="js/auth.js?v=13"></script>
    <script src="js/home.js?v=10"></script>
    <script src="js/account.js?v=10"></script>
    <script src="js/app.js?v=14"></script>

  </body>
</html>

================================================
FILE: frontend/css/account.css
================================================
.account-control {
position: relative;
z-index: 20;
}
.account-trigger {
display: flex;
align-items: center;
gap: 10px;
padding: 7px 10px 7px 7px;
border: 1px solid var(--line);
border-radius: 15px;
background: var(--surface);
color: var(--text);
text-align: left;
cursor: pointer;
box-shadow: var(--shadow-soft);
}
.account-avatar {
width: 38px;
height: 38px;
display: grid;
place-items: center;
flex: 0 0 38px;
border-radius: 50%;
background: var(--primary-soft);
color: var(--primary-dark);
font-size: 15px;
font-weight: 800;
}
.account-trigger-copy {
display: flex;
flex-direction: column;
gap: 3px;
}
.account-trigger-copy strong {
max-width: 160px;
overflow: hidden;
color: var(--text);
font-size: 12px;
text-overflow: ellipsis;
white-space: nowrap;
}
.account-trigger-copy small {
color: var(--text-muted);
font-size: 10px;
}
.account-panel {
position: absolute;
top: calc(100% + 10px);
right: 0;
width: min(300px, calc(100vw - 32px));
padding: 14px;
border: 1px solid var(--line);
border-radius: 16px;
background: var(--surface-solid);
box-shadow: var(--shadow);
}
.account-identity {
display: flex;
align-items: center;
gap: 10px;
padding: 5px 5px 14px;
border-bottom: 1px solid var(--line);
}
.account-identity > span:last-child {
display: flex;
min-width: 0;
flex-direction: column;
gap: 4px;
}
.account-identity strong {
overflow: hidden;
color: var(--text);
font-size: 12px;
text-overflow: ellipsis;
}
.account-identity small {
overflow: hidden;
color: var(--text-muted);
font-size: 10px;
text-overflow: ellipsis;
}
.account-actions {
display: grid;
gap: 3px;
padding: 9px 0;
}
.account-actions button,
.account-logout {
width: 100%;
display: flex;
align-items: center;
justify-content: space-between;
padding: 10px;
border-radius: 9px;
background: transparent;
color: var(--text-soft);
font-size: 12px;
text-align: left;
cursor: pointer;
}
.account-actions button:hover {
background: var(--surface-soft);
color: var(--text);
}
.account-actions button span {
color: var(--text-muted);
font-size: 10px;
}
.account-logout {
justify-content: flex-start;
border-top: 1px solid var(--line);
border-radius: 0 0 8px 8px;
color: var(--danger);
}
.account-dialog {
position: fixed;
inset: 0;
z-index: 100;
display: grid;
place-items: center;
padding: 20px;
}
.account-dialog-backdrop {
position: absolute;
inset: 0;
background: rgba(25, 28, 28, 0.38);
backdrop-filter: blur(5px);
}
.account-dialog-card {
position: relative;
width: min(460px, 100%);
padding: 28px;
border: 1px solid var(--line);
border-radius: 20px;
background: var(--surface-solid);
box-shadow: var(--shadow);
}
.account-dialog-card h2 {
margin: 0 0 14px;
color: var(--text);
font-size: 24px;
}
.account-dialog-card p {
margin-top: 10px;
color: var(--text-soft);
font-size: 13px;
line-height: 1.65;
}
.account-dialog-close {
position: absolute;
top: 14px;
right: 14px;
width: 32px;
height: 32px;
border-radius: 50%;
background: var(--surface-soft);
color: var(--text-soft);
font-size: 20px;
cursor: pointer;
}
.profile-details {
margin: 0;
}
.profile-details div {
display: grid;
grid-template-columns: 130px minmax(0, 1fr);
gap: 12px;
padding: 12px 0;
border-top: 1px solid var(--line);
}
.profile-details dt {
color: var(--text-muted);
font-size: 12px;
}
.profile-details dd {
margin: 0;
overflow-wrap: anywhere;
color: var(--text);
font-size: 12px;
}
@media (max-width: 760px) {
.account-trigger-copy {
display: none;
}
.account-trigger {
padding: 6px;
}
.account-avatar {
width: 36px;
height: 36px;
flex-basis: 36px;
}
}

================================================
FILE: frontend/css/auth.css
================================================
.auth-view {
overflow: visible;
}
.auth-layout {
display: grid;
grid-template-columns: minmax(0, 1.08fr) minmax(400px, 0.92fr);
overflow: hidden;
border: 1px solid var(--line);
border-radius: var(--radius-xl);
background: var(--surface);
box-shadow: var(--shadow);
backdrop-filter: blur(20px);
}
.auth-panel {
padding: 58px clamp(28px, 5vw, 76px) 60px;
background: linear-gradient(145deg, var(--surface-solid), var(--surface));
border-right: 1px solid var(--line);
}
.auth-heading {
max-width: 610px;
}
.welcome-label,
.small-label {
display: inline-block;
margin-bottom: 12px;
color: var(--primary-dark);
font-size: 10px;
font-weight: 800;
letter-spacing: 0.16em;
}
.auth-heading h1 {
max-width: 570px;
color: var(--text);
font-size: clamp(42px, 5vw, 68px);
font-weight: 700;
line-height: 0.98;
}
.auth-heading p {
max-width: 520px;
margin-top: 20px;
color: var(--text-soft);
font-size: 16px;
line-height: 1.65;
}
.auth-tabs {
position: relative;
display: grid;
grid-template-columns: 1fr 1fr;
max-width: 430px;
margin: 38px 0 30px;
border-bottom: 1px solid var(--line);
}
.auth-tab {
padding: 13px 10px 15px;
background: transparent;
color: var(--text-muted);
font-size: 14px;
font-weight: 700;
cursor: pointer;
}
.auth-tab.is-active {
color: var(--text);
}
.tab-indicator {
position: absolute;
bottom: -1px;
left: 0;
width: 50%;
height: 2px;
border-radius: 999px;
background: var(--primary);
transition: transform 0.3s ease;
}
.auth-tab:nth-child(2).is-active ~ .tab-indicator {
transform: translateX(100%);
}
.auth-form {
max-width: 600px;
}
.form-group {
margin-bottom: 20px;
}
.form-label {
display: block;
margin-bottom: 8px;
color: var(--text);
font-size: 12px;
font-weight: 700;
}
.input-wrapper {
position: relative;
}
.input-icon {
position: absolute;
top: 50%;
left: 16px;
transform: translateY(-50%);
color: var(--text-muted);
font-size: 13px;
font-weight: 700;
pointer-events: none;
}
.input-wrapper input {
width: 100%;
height: 50px;
padding: 0 17px 0 42px;
border: 1px solid var(--line);
border-radius: var(--radius-sm);
background: var(--surface-solid);
color: var(--text);
}
.input-wrapper input::placeholder {
color: var(--text-muted);
}
.analysis-feedback-summary {
margin: 0;
font-weight: 700;
}
.analysis-pattern-list {
display: grid;
gap: 12px;
margin: 12px 0 0;
padding-left: 20px;
}
.analysis-pattern-list li p {
margin: 4px 0 0;
}
.analysis-pattern-recommendation {
font-weight: 650;
}
.analysis-pattern-list li small {
display: block;
margin-top: 5px;
opacity: 0.8;
}
.input-wrapper input:focus {
border-color: var(--primary);
box-shadow: 0 0 0 4px var(--primary-soft);
}
.selection-section {
margin-top: 34px;
}
.section-header {
display: flex;
align-items: flex-end;
justify-content: space-between;
gap: 20px;
margin-bottom: 14px;
}
.section-header > div:first-child {
display: flex;
align-items: flex-start;
gap: 12px;
}
.section-number {
display: grid;
place-items: center;
width: 28px;
height: 28px;
flex: 0 0 28px;
border-radius: 9px;
background: var(--primary-soft);
color: var(--primary-dark);
font-size: 10px;
font-weight: 800;
}
.section-header h2 {
color: var(--text);
font-size: 15px;
font-weight: 750;
}
.section-header p,
.selection-hint {
margin-top: 4px;
color: var(--text-muted);
font-size: 12px;
}
.section-status,
.point-counter {
color: var(--text-muted);
font-size: 11px;
font-weight: 700;
}
.point-counter strong {
color: var(--primary-dark);
font-size: 13px;
}
.selection-hint {
margin: 0 0 13px;
line-height: 1.5;
}
.password-stage-status {
margin: 0 0 13px;
color: var(--primary-dark);
font-size: 12px;
font-weight: 750;
}
.refresh-images-button {
margin: 0 0 10px auto;
padding: 7px 11px;
border: 1px solid var(--line);
border-radius: 9px;
background: var(--surface);
color: var(--primary-dark);
font-size: 11px;
font-weight: 700;
cursor: pointer;
}
.refresh-images-button:disabled {
cursor: not-allowed;
opacity: 0.55;
}
.image-options {
display: grid;
grid-template-columns: repeat(5, minmax(0, 1fr));
gap: 9px;
}
.image-options[data-mode="login"] {
grid-template-columns: repeat(3, minmax(0, 1fr));
}
.image-options .image-option {
position: relative;
min-width: 0;
aspect-ratio: 1.35;
overflow: hidden;
padding: 0;
border: 2px solid transparent;
border-radius: 13px;
background: var(--surface-soft);
cursor: pointer;
}
.image-option.is-selected {
border-color: var(--primary);
box-shadow: 0 0 0 3px var(--primary-soft);
}
.image-options img {
display: block;
width: 100%;
height: 100%;
object-fit: cover;
}
.image-options .image-option span {
position: absolute;
right: 3px;
bottom: 3px;
left: 3px;
color: #fff;
font-size: 9px;
text-shadow: 0 1px 4px #000;
}
.image-stage {
position: relative;
width: 100%;
aspect-ratio: 16 / 9;
min-height: 300px;
overflow: hidden;
border: 1px solid var(--line);
border-radius: 20px;
background: var(--surface-soft);
}
.image-stage.is-empty {
display: flex;
align-items: center;
justify-content: center;
background:
radial-gradient(circle at 30% 20%, var(--primary-soft), transparent 34%),
var(--surface-soft);
}
.stage-empty {
display: flex;
align-items: center;
justify-content: center;
flex-direction: column;
gap: 8px;
color: var(--text-muted);
text-align: center;
}
.stage-empty strong {
color: var(--text-soft);
font-size: 14px;
}
.stage-empty > span:last-child {
font-size: 11px;
}
.empty-illustration {
position: relative;
width: 70px;
height: 70px;
margin-bottom: 8px;
}
.empty-illustration i {
position: absolute;
width: 9px;
height: 9px;
border-radius: 50%;
background: var(--primary);
box-shadow: 0 0 0 5px var(--primary-soft);
}
.empty-illustration i:nth-child(1) {
top: 8px;
left: 31px;
}
.empty-illustration i:nth-child(2) {
top: 27px;
left: 11px;
background: var(--peach);
}
.empty-illustration i:nth-child(3) {
top: 28px;
right: 10px;
background: var(--lavender);
}
.empty-illustration i:nth-child(4) {
bottom: 6px;
left: 20px;
background: var(--yellow);
}
.empty-illustration i:nth-child(5) {
right: 19px;
bottom: 8px;
background: var(--blue);
}
.image-frame {
position: absolute;
inset: 0;
}
.image-frame img {
display: block;
width: 100%;
height: 100%;
object-fit: cover;
user-select: none;
}
.points-layer {
position: absolute;
inset: 0;
pointer-events: none;
}
.point-marker {
position: absolute;
display: grid;
place-items: center;
width: 26px;
height: 26px;
padding: 0;
transform: translate(-50%, -50%);
border: 3px solid #fff;
border-radius: 50%;
background: var(--primary);
color: #fff;
font-size: 10px;
font-weight: 800;
box-shadow: 0 5px 14px rgba(0, 0, 0, 0.22);
pointer-events: auto;
touch-action: none;
cursor: grab;
user-select: none;
}
.point-marker:active {
cursor: grabbing;
}
.point-actions {
display: flex;
align-items: center;
justify-content: space-between;
gap: 16px;
margin-top: 10px;
}
.point-action-buttons {
display: flex;
align-items: center;
gap: 12px;
}
.point-feedback {
color: var(--text-muted);
font-size: 11px;
}
.reset-button,
.undo-button {
padding: 5px 0;
background: transparent;
color: var(--text-muted);
font-size: 11px;
font-weight: 700;
cursor: pointer;
}
.undo-button {
display: grid;
place-items: center;
width: 28px;
height: 28px;
padding: 0;
}
.undo-button span {
font-size: 21px;
line-height: 1;
}
.reset-button:disabled,
.undo-button:disabled {
opacity: 0.35;
cursor: not-allowed;
}
.feedback {
margin-top: 14px;
padding: 12px 14px;
border-radius: 12px;
font-size: 12px;
line-height: 1.5;
}
.feedback-analysis,
.feedback.is-success {
background: var(--primary-soft);
color: var(--primary-dark);
}
.feedback.is-warning,
.feedback-error {
background: var(--danger-soft);
color: var(--danger);
}
.feedback.is-pending {
background: var(--blue-soft);
color: var(--text-soft);
}
.analysis-method-selector {
margin-top: 22px;
padding: 18px 18px 12px;
border: 1px solid var(--line);
border-radius: 16px;
background: var(--surface-solid);
}
.method-header {
margin-bottom: 0;
}
.method-header h2 {
font-size: 15px;
}
.method-header p {
margin-top: 6px;
}
.method-options {
display: grid;
grid-template-columns: repeat(2, minmax(0, 1fr));
gap: 10px;
margin-top: 16px;
}
.tolerance-controls {
margin-bottom: 24px;
}
.tolerance-mode-options {
display: grid;
grid-template-columns: repeat(2, minmax(0, 1fr));
gap: 10px;
margin-top: 16px;
}
.tolerance-mode-option {
display: flex;
align-items: center;
gap: 10px;
min-height: 46px;
padding: 12px;
border: 1px solid var(--line);
border-radius: 12px;
background: var(--surface-soft);
color: var(--text);
font-size: 12px;
font-weight: 700;
cursor: pointer;
}
.tolerance-mode-option input {
accent-color: var(--primary);
}
.manual-tolerance-controls {
margin-top: 14px;
padding: 14px;
border: 1px solid var(--line);
border-radius: 12px;
background: var(--surface-soft);
}
.tolerance-radius-label {
display: flex;
justify-content: space-between;
gap: 12px;
color: var(--text);
font-size: 12px;
font-weight: 700;
}
.tolerance-radius-label output {
color: var(--primary-dark);
}
#tolerance-radius {
width: 100%;
margin: 14px 0 4px;
accent-color: var(--primary);
}
.tolerance-radius-hint {
margin: 4px 0 0;
color: var(--text-muted);
font-size: 11px;
line-height: 1.5;
}
.method-option {
display: flex;
align-items: center;
gap: 10px;
min-height: 46px;
padding: 12px 12px;
border: 1px solid var(--line);
border-radius: 12px;
background: var(--surface-soft);
color: var(--text);
font-size: 12px;
font-weight: 700;
cursor: pointer;
}
.method-option input {
accent-color: var(--primary);
}
.analyze-button,
.submit-button {
position: relative;
width: 100%;
min-height: 52px;
display: flex;
align-items: center;
justify-content: center;
border-radius: 15px;
font-weight: 750;
cursor: pointer;
}
.analyze-button {
margin-top: 22px;
border: 1px solid var(--line);
background: var(--surface-solid);
color: var(--text-soft);
}
.submit-button {
margin-top: 10px;
background: var(--primary);
color: #fff;
box-shadow: 0 10px 25px rgba(111, 148, 136, 0.25);
}
.restart-password-button {
width: 100%;
min-height: 44px;
margin-top: 10px;
border: 1px solid var(--line);
border-radius: 12px;
background: var(--surface-solid);
color: var(--primary-dark);
font-weight: 700;
cursor: pointer;
}
.analyze-button:disabled,
.submit-button:disabled {
opacity: 0.45;
cursor: not-allowed;
}
.submit-arrow {
position: absolute;
right: 18px;
font-size: 20px;
}
.spinner {
width: 16px;
height: 16px;
margin-left: 8px;
border: 2px solid rgba(255, 255, 255, 0.35);
border-top-color: currentColor;
border-radius: 50%;
animation: spin 0.7s linear infinite;
}
@keyframes spin {
to {
transform: rotate(360deg);
}
}
.education {
margin-top: 50px;
padding-top: 35px;
border-top: 1px solid var(--line);
}
.education-heading {
max-width: 650px;
}
.education-heading h2 {
color: var(--text);
font-size: 25px;
line-height: 1.1;
}
.education-heading p {
margin-top: 9px;
color: var(--text-soft);
font-size: 13px;
line-height: 1.6;
}
.pattern-grid {
display: grid;
grid-template-columns: repeat(2, minmax(0, 1fr));
gap: 10px;
margin-top: 20px;
}
.pattern-card {
width: 100%;
min-height: 78px;
display: flex;
align-items: center;
gap: 14px;
padding: 12px;
border: 1px solid var(--line);
border-radius: 15px;
background: var(--surface-solid);
color: var(--text);
text-align: left;
cursor: pointer;
}
.pattern-card-content {
display: flex;
flex-direction: column;
gap: 4px;
min-width: 0;
}
.pattern-card-content strong {
color: var(--text);
font-size: 12px;
}
.pattern-card-content > span {
color: var(--text-muted);
font-size: 10px;
line-height: 1.4;
}
.pattern-card-content small {
color: var(--primary-dark);
font-size: 9px;
font-weight: 700;
}
.pattern-visual {
position: relative;
width: 58px;
height: 50px;
flex: 0 0 58px;
border-radius: 11px;
background: var(--surface-soft);
}
.pattern-visual i {
position: absolute;
width: 5px;
height: 5px;
border-radius: 50%;
background: var(--primary);
}
.pattern-cluster i:nth-child(1) {
left: 25px;
top: 20px;
}
.pattern-cluster i:nth-child(2) {
left: 31px;
top: 24px;
}
.pattern-cluster i:nth-child(3) {
left: 23px;
top: 29px;
}
.pattern-cluster i:nth-child(4) {
left: 36px;
top: 18px;
}
.pattern-cluster i:nth-child(5) {
left: 29px;
top: 32px;
}
.pattern-line i:nth-child(1) {
left: 10px;
top: 36px;
}
.pattern-line i:nth-child(2) {
left: 20px;
top: 30px;
}
.pattern-line i:nth-child(3) {
left: 30px;
top: 24px;
}
.pattern-line i:nth-child(4) {
left: 40px;
top: 18px;
}
.pattern-line i:nth-child(5) {
left: 48px;
top: 13px;
}
.pattern-regular i:nth-child(1) {
left: 11px;
top: 13px;
}
.pattern-regular i:nth-child(2) {
left: 37px;
top: 13px;
}
.pattern-regular i:nth-child(3) {
left: 24px;
top: 25px;
}
.pattern-regular i:nth-child(4) {
left: 11px;
top: 37px;
}
.pattern-regular i:nth-child(5) {
left: 37px;
top: 37px;
}
.pattern-angular i:nth-child(1) {
left: 12px;
top: 34px;
}
.pattern-angular i:nth-child(2) {
left: 21px;
top: 25px;
}
.pattern-angular i:nth-child(3) {
left: 30px;
top: 34px;
}
.pattern-angular i:nth-child(4) {
left: 39px;
top: 25px;
}
.pattern-angular i:nth-child(5) {
left: 48px;
top: 34px;
}
.visual-panel {
display: flex;
flex-direction: column;
padding: 32px;
background:
radial-gradient(circle at 90% 5%, var(--lavender-soft), transparent 32%),
radial-gradient(circle at 5% 90%, var(--peach-soft), transparent 30%),
var(--surface-soft);
}
.visual-top,
.visual-card-header,
.visual-card-footer {
display: flex;
align-items: center;
justify-content: space-between;
gap: 15px;
}
.visual-badge {
padding: 7px 10px;
border-radius: 999px;
background: var(--primary-soft);
color: var(--primary-dark);
font-size: 9px;
font-weight: 800;
}
.visual-theme-text {
display: flex;
gap: 8px;
color: var(--text-muted);
font-size: 10px;
}
.visual-theme-text span + span::before {
content: "·";
margin-right: 8px;
}
.visual-card {
margin-top: 25px;
overflow: hidden;
border: 1px solid var(--line);
border-radius: 25px;
background: var(--surface-solid);
box-shadow: var(--shadow-soft);
}
.visual-card-header {
padding: 20px 22px;
border-bottom: 1px solid var(--line);
}
.visual-card-header > div {
display: flex;
flex-direction: column;
gap: 4px;
}
.visual-card-header span:first-child {
color: var(--text-muted);
font-size: 9px;
font-weight: 800;
}
.visual-card-header strong {
color: var(--text);
font-size: 15px;
}
.visual-canvas {
position: relative;
min-height: 430px;
overflow: hidden;
background: linear-gradient(
145deg,
var(--primary-soft),
var(--lavender-soft) 50%,
var(--peach-soft)
);
}
.canvas-decoration {
position: absolute;
border-radius: 50%;
opacity: 0.55;
}
.decoration-one {
width: 180px;
height: 180px;
top: -70px;
right: -40px;
background: var(--peach);
}
.decoration-two {
width: 140px;
height: 140px;
bottom: -50px;
left: -35px;
background: var(--lavender);
}
.connection-line {
position: absolute;
inset: 35px;
width: calc(100% - 70px);
height: calc(100% - 70px);
overflow: visible;
}
.connection-line path {
fill: none;
stroke: var(--primary-dark);
stroke-width: 2;
stroke-linecap: round;
stroke-dasharray: 7 9;
opacity: 0.7;
}
.visual-point {
position: absolute;
z-index: 2;
width: 42px;
height: 42px;
display: grid;
place-items: center;
transform: translate(-50%, -50%);
border: 4px solid rgba(255, 255, 255, 0.8);
border-radius: 50%;
background: var(--primary-dark);
color: #fff;
box-shadow: 0 8px 20px rgba(55, 74, 68, 0.2);
cursor: grab;
touch-action: none;
user-select: none;
animation: visualFloat 4s ease-in-out infinite;
}
@keyframes visualFloat {
0%,
100% {
translate: 0 0;
}
50% {
translate: 0 -5px;
}
}
.visual-point span {
font-size: 11px;
font-weight: 800;
}
.point-1 {
left: 13%;
top: 68%;
}
.point-2 {
left: 31%;
top: 28%;
animation-delay: -0.8s;
}
.point-3 {
left: 54%;
top: 48%;
animation-delay: -1.5s;
}
.point-4 {
left: 85%;
top: 17%;
animation-delay: -2.1s;
}
.point-5 {
left: 79%;
top: 88%;
animation-delay: -2.8s;
}
.visual-point.is-dragging {
animation: none;
cursor: grabbing;
transform: translate(-50%, -50%) scale(1.12);
}
.canvas-message {
position: absolute;
top: 50%;
left: 50%;
width: 72%;
transform: translate(-50%, -50%);
text-align: center;
pointer-events: none;
}
.canvas-message span {
display: block;
margin-bottom: 9px;
color: var(--primary-dark);
font-size: 9px;
font-weight: 800;
}
.canvas-message strong {
color: var(--text);
font-size: 30px;
line-height: 1.05;
}
.visual-card-footer {
padding: 15px 20px;
color: var(--text-muted);
font-size: 10px;
}
.visual-card-footer > div {
display: flex;
align-items: center;
gap: 7px;
}
.footer-dot,
.status-dot {
width: 7px;
height: 7px;
border-radius: 50%;
background: var(--primary);
}
.visual-information {
display: flex;
gap: 13px;
margin-top: 18px;
padding: 17px;
border: 1px solid var(--line);
border-radius: 17px;
background: var(--surface-solid);
}
.information-icon {
width: 27px;
height: 27px;
display: grid;
place-items: center;
flex: 0 0 27px;
border-radius: 9px;
background: var(--yellow-soft);
color: var(--text-soft);
}
.visual-information strong {
display: block;
margin-bottom: 4px;
color: var(--text);
font-size: 12px;
}
.visual-information p {
color: var(--text-soft);
font-size: 10px;
line-height: 1.55;
}
.feature-row {
display: grid;
grid-template-columns: repeat(3, 1fr);
gap: 8px;
margin-top: auto;
padding-top: 18px;
}
.feature-item {
display: flex;
flex-direction: column;
padding: 10px 11px;
border-radius: 13px;
background: var(--surface-solid);
}
.feature-item > span {
color: var(--primary-dark);
font-size: 8px;
font-weight: 800;
}
.feature-item strong {
margin-top: 5px;
color: var(--text);
font-size: 10px;
}
.feature-item small {
margin-top: 2px;
color: var(--text-muted);
font-size: 8px;
}
.pattern-modal {
position: fixed;
inset: 0;
z-index: 1000;
display: flex;
align-items: center;
justify-content: center;
padding: 20px;
opacity: 0;
visibility: hidden;
pointer-events: none;
transition:
opacity 0.25s ease,
visibility 0.25s ease;
}
.pattern-modal.is-open {
opacity: 1;
visibility: visible;
pointer-events: auto;
}
.pattern-modal-backdrop {
position: absolute;
inset: 0;
background: rgba(25, 28, 28, 0.4);
backdrop-filter: blur(8px);
}
.pattern-modal-card {
position: relative;
z-index: 1;
width: min(420px, 100%);
padding: 30px;
border: 1px solid var(--line);
border-radius: 24px;
background: var(--surface-solid);
box-shadow: var(--shadow);
}
.pattern-modal-close {
position: absolute;
top: 14px;
right: 14px;
width: 30px;
height: 30px;
border-radius: 50%;
background: var(--surface-soft);
color: var(--text-muted);
font-size: 20px;
cursor: pointer;
}
.modal-pattern-visual {
position: relative;
height: 150px;
margin-bottom: 24px;
border-radius: 18px;
background: var(--primary-soft);
}
.modal-pattern-point {
position: absolute;
z-index: 2;
width: 14px;
height: 14px;
border: 3px solid var(--surface-solid);
border-radius: 50%;
background: var(--primary-dark);
}
.pattern-modal-card h2 {
color: var(--text);
font-size: 25px;
}
.pattern-modal-card > p {
margin-top: 12px;
color: var(--text-soft);
font-size: 13px;
line-height: 1.65;
}
.pattern-modal-tip {
display: flex;
flex-direction: column;
gap: 5px;
margin-top: 20px;
padding: 13px 15px;
border-radius: 13px;
background: var(--primary-soft);
}
.pattern-modal-tip span {
color: var(--primary-dark);
font-size: 9px;
font-weight: 800;
}
.pattern-modal-tip strong {
color: var(--text);
font-size: 11px;
line-height: 1.5;
}
.confirmation-modal {
position: fixed;
inset: 0;
z-index: 1001;
display: flex;
align-items: center;
justify-content: center;
padding: 20px;
opacity: 0;
visibility: hidden;
pointer-events: none;
transition:
opacity 0.25s ease,
visibility 0.25s ease;
}
.confirmation-modal.is-open {
opacity: 1;
visibility: visible;
pointer-events: auto;
}
.confirmation-modal-backdrop {
position: absolute;
inset: 0;
background: rgba(25, 28, 28, 0.4);
backdrop-filter: blur(8px);
}
.confirmation-modal-card {
position: relative;
z-index: 1;
width: min(420px, 100%);
padding: 30px;
border: 1px solid var(--line);
border-radius: 24px;
background: var(--surface-solid);
box-shadow: var(--shadow);
}
.confirmation-modal-card h2 {
color: var(--text);
font-size: 25px;
}
.confirmation-modal-card p {
margin-top: 12px;
color: var(--text-soft);
font-size: 13px;
line-height: 1.65;
}
.confirmation-modal-button {
margin-top: 20px;
padding: 11px 18px;
border-radius: 999px;
background: var(--primary);
color: #fff;
font-size: 12px;
font-weight: 700;
cursor: pointer;
}
@media (max-width: 1120px) {
.auth-layout {
grid-template-columns: 1fr;
}
.auth-panel {
border-right: 0;
border-bottom: 1px solid var(--line);
}
.visual-panel {
min-height: 650px;
}
.feature-row {
margin-top: 20px;
}
}
@media (max-width: 760px) {
.auth-panel {
padding: 35px 22px 45px;
}
.auth-heading h1 {
font-size: 42px;
}
.auth-heading p {
font-size: 14px;
}
.auth-tabs {
margin-top: 28px;
}
.image-options {
grid-template-columns: repeat(3, minmax(0, 1fr));
}
.image-stage {
min-height: 260px;
}
.pattern-grid {
grid-template-columns: 1fr;
}
.visual-panel {
padding: 22px;
min-height: auto;
}
.visual-canvas {
min-height: 360px;
}
}
@media (max-width: 480px) {
.auth-panel {
padding: 28px 17px 38px;
}
.auth-heading h1 {
font-size: 37px;
}
.section-header {
align-items: flex-start;
}
.section-status {
display: none;
}
.image-options {
grid-template-columns: repeat(2, minmax(0, 1fr));
}
.point-actions {
align-items: flex-start;
flex-direction: column;
}
.visual-panel {
padding: 17px;
}
.visual-top {
align-items: flex-start;
flex-direction: column;
}
.visual-canvas {
min-height: 300px;
}
.feature-row {
grid-template-columns: 1fr;
}
.pattern-modal-card {
padding: 24px;
}
}

================================================
FILE: frontend/css/home.css
================================================
.home-view {
min-height: 70vh;
}
.home-topbar {
display: flex;
align-items: flex-end;
justify-content: space-between;
gap: 28px;
margin: 22px 0 30px;
}
.home-topbar h1 {
max-width: 760px;
color: var(--text);
font-size: clamp(36px, 4vw, 54px);
line-height: 1.02;
}
.home-topbar p {
margin-top: 12px;
color: var(--text-soft);
font-size: 15px;
}
.home-layout {
display: grid;
grid-template-columns: minmax(0, 1fr) 300px;
align-items: start;
gap: 24px;
}
.home-feed {
min-width: 0;
}
.credential-panel {
display: grid;
grid-template-columns: minmax(240px, 0.78fr) minmax(280px, 1.22fr);
overflow: hidden;
border: 1px solid var(--line);
border-radius: var(--radius-lg);
background: var(--surface);
box-shadow: var(--shadow-soft);
}
.credential-copy {
padding: 28px;
}
.credential-copy h2 {
margin: 2px 0 8px;
color: var(--text);
font-size: 24px;
}
.credential-copy > p {
color: var(--text-soft);
font-size: 13px;
line-height: 1.55;
}
.credential-state {
display: flex;
align-items: center;
gap: 9px;
margin-top: 20px;
color: var(--primary-dark);
font-size: 12px;
}
.credential-state .status-dot {
width: 9px;
height: 9px;
}
.credential-sequence {
margin-top: 27px;
}
.sequence-preview {
display: flex;
gap: 8px;
margin-top: 9px;
}
.sequence-point {
width: 34px;
height: 34px;
display: grid;
place-items: center;
border-radius: 10px;
background: var(--primary-soft);
color: var(--primary-dark);
font-size: 11px;
font-weight: 800;
}
.text-action {
margin-top: 24px;
padding: 0;
background: transparent;
color: var(--primary-dark);
font-size: 12px;
font-weight: 750;
cursor: pointer;
}
.text-action span {
margin-left: 5px;
}
.credential-image {
position: relative;
min-height: 320px;
overflow: hidden;
background: var(--surface-soft);
}
.credential-image img {
display: block;
width: 100%;
height: 100%;
min-height: 320px;
object-fit: cover;
}
.home-image-points {
position: absolute;
inset: 0;
}
.home-point-marker {
position: absolute;
display: grid;
place-items: center;
width: 26px;
height: 26px;
transform: translate(-50%, -50%);
border: 3px solid #fff;
border-radius: 50%;
background: var(--primary-dark);
color: #fff;
font-size: 10px;
font-weight: 800;
box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}
.repetition-panel {
margin-top: 24px;
padding: 26px;
border: 1px solid var(--line);
border-radius: var(--radius-lg);
background: var(--surface);
box-shadow: var(--shadow-soft);
}
.repetition-panel .feed-heading {
margin-bottom: 18px;
}
.repetition-panel .feed-heading h2 {
margin-top: 2px;
}
.repetition-panel .feed-heading p {
max-width: 690px;
margin-top: 8px;
color: var(--text-soft);
font-size: 12px;
line-height: 1.55;
}
.repetition-history-status {
padding: 16px;
border-radius: var(--radius-sm);
background: var(--surface-soft);
color: var(--text-soft);
font-size: 12px;
line-height: 1.6;
}
.repetition-stats {
display: grid;
grid-template-columns: repeat(3, minmax(0, 1fr));
gap: 12px;
margin-bottom: 18px;
}
.repetition-stat {
display: flex;
flex-direction: column;
gap: 7px;
padding: 15px;
border: 1px solid var(--line);
border-radius: var(--radius-sm);
background: var(--surface-solid);
}
.repetition-stat span {
color: var(--text-muted);
font-size: 10px;
}
.repetition-stat strong {
color: var(--text);
font-size: 23px;
}
.repetition-chart-scroll {
overflow-x: auto;
padding: 8px 0;
border: 1px solid var(--line);
border-radius: var(--radius-sm);
background: var(--surface-solid);
}
.repetition-chart {
display: block;
width: 100%;
min-width: 640px;
height: 260px;
}
.chart-grid-line {
stroke: var(--line);
stroke-width: 1;
}
.chart-goal-line {
stroke: var(--primary-dark);
stroke-width: 2;
stroke-dasharray: 7 6;
}
.chart-axis-line {
stroke: var(--text-muted);
stroke-width: 1;
}
.chart-streak-line {
fill: none;
stroke: var(--primary);
stroke-width: 3;
stroke-linecap: round;
stroke-linejoin: round;
}
.chart-point-correct {
fill: var(--primary-dark);
stroke: var(--surface-solid);
stroke-width: 2;
}
.chart-point-failure {
fill: var(--danger);
stroke: var(--surface-solid);
stroke-width: 2;
}
.chart-axis-label {
fill: var(--text-muted);
font-size: 11px;
}
.chart-axis-title {
fill: var(--text-soft);
font-size: 11px;
font-weight: 700;
}
.repetition-legend {
display: flex;
flex-wrap: wrap;
gap: 16px;
margin: 12px 2px 18px;
}
.repetition-legend > span {
display: inline-flex;
align-items: center;
gap: 7px;
color: var(--text-soft);
font-size: 10px;
}
.repetition-legend i {
width: 9px;
height: 9px;
display: inline-block;
border-radius: 50%;
}
.repetition-legend .legend-correct {
background: var(--primary-dark);
}
.repetition-legend .legend-failure {
background: var(--danger);
}
.repetition-legend .legend-goal {
width: 18px;
height: 0;
border-top: 2px dashed var(--primary-dark);
border-radius: 0;
}
.repetition-conclusion {
padding: 17px 19px;
border-radius: var(--radius-sm);
background: var(--primary-soft);
}
.repetition-conclusion .small-label {
margin-bottom: 5px;
}
.repetition-conclusion p {
color: var(--text);
font-size: 12px;
line-height: 1.65;
}
.education-feed,
.resource-section {
margin-top: 36px;
}
.feed-heading {
display: flex;
align-items: flex-end;
justify-content: space-between;
margin-bottom: 15px;
}
.feed-heading h2 {
color: var(--text);
font-size: 23px;
}
.education-article {
padding: 22px;
border: 1px solid var(--line);
border-radius: 16px;
background: var(--surface);
}
.article-primary {
background: linear-gradient(
120deg,
var(--primary-soft),
var(--surface-solid) 80%
);
}
.article-pair {
display: grid;
grid-template-columns: repeat(2, minmax(0, 1fr));
gap: 14px;
margin-top: 14px;
}
.article-peach {
background: linear-gradient(135deg, var(--peach-soft), var(--surface-solid));
}
.article-blue {
background: linear-gradient(135deg, var(--blue-soft), var(--surface-solid));
}
.article-index {
color: var(--primary-dark);
font-size: 9px;
font-weight: 800;
}
.education-article h3 {
margin-top: 10px;
color: var(--text);
font-size: 18px;
}
.education-article p {
margin-top: 8px;
color: var(--text-soft);
font-size: 12px;
line-height: 1.65;
}
.resource-list {
border-top: 1px solid var(--line);
}
.resource-list a {
display: grid;
grid-template-columns: 38px minmax(0, 1fr) 20px;
align-items: center;
gap: 12px;
padding: 15px 5px;
border-bottom: 1px solid var(--line);
color: var(--text);
text-decoration: none;
}
.resource-list a:hover strong {
color: var(--primary-dark);
}
.resource-number {
color: var(--primary-dark);
font-size: 10px;
font-weight: 800;
}
.resource-list a > span:nth-child(2) {
display: flex;
flex-direction: column;
gap: 4px;
}
.resource-list strong {
font-size: 13px;
}
.resource-list small {
color: var(--text-muted);
font-size: 11px;
}
.resource-note {
margin-top: 12px;
color: var(--text-muted);
font-size: 10px;
}
.home-sidebar {
display: grid;
gap: 14px;
}
.sidebar-section {
padding: 20px;
border: 1px solid var(--line);
border-radius: 16px;
background: var(--surface);
}
.sidebar-section .small-label {
margin-bottom: 15px;
}
.sidebar-status {
display: flex;
align-items: center;
gap: 10px;
}
.status-mark {
width: 30px;
height: 30px;
display: grid;
place-items: center;
border-radius: 50%;
background: var(--primary-soft);
color: var(--primary-dark);
font-weight: 800;
}
.sidebar-status > div {
display: flex;
flex-direction: column;
gap: 3px;
}
.sidebar-status strong,
.sidebar-section > strong {
color: var(--text);
font-size: 12px;
}
.sidebar-status small {
color: var(--text-muted);
font-size: 10px;
}
.sidebar-divider {
height: 1px;
margin: 17px 0;
background: var(--line);
}
.sidebar-section p {
margin-top: 7px;
color: var(--text-soft);
font-size: 11px;
line-height: 1.55;
}
.did-you-know {
background: linear-gradient(145deg, var(--yellow-soft), var(--surface));
}
.did-you-know > p {
color: var(--text);
font-size: 14px;
font-weight: 650;
}
.fact-mark {
display: flex;
align-items: baseline;
gap: 8px;
margin-top: 17px;
color: var(--primary-dark);
font-size: 30px;
font-weight: 800;
}
.fact-mark span {
color: var(--text-muted);
font-size: 10px;
font-weight: 500;
}
.project-info h3 {
color: var(--text);
font-size: 16px;
}
@media (max-width: 1000px) {
.home-layout {
grid-template-columns: minmax(0, 1fr) 260px;
}
.credential-panel {
grid-template-columns: 1fr;
}
.credential-image,
.credential-image img {
min-height: 280px;
}
}
@media (max-width: 760px) {
.home-topbar {
align-items: flex-start;
flex-direction: column;
margin-top: 25px;
}
.home-layout {
grid-template-columns: 1fr;
}
.home-sidebar {
grid-template-columns: repeat(2, minmax(0, 1fr));
}
.project-info {
grid-column: 1/-1;
}
}
@media (max-width: 520px) {
.home-topbar h1 {
font-size: 36px;
}
.credential-copy {
padding: 22px;
}
.article-pair,
.home-sidebar {
grid-template-columns: 1fr;
}
.project-info {
grid-column: auto;
}
.repetition-panel {
padding: 19px;
}
.repetition-stats {
grid-template-columns: 1fr;
}
.education-article {
padding: 18px;
}
}

================================================
FILE: frontend/css/style.css
================================================

- {
  box-sizing: border-box;
  }
  html {
  scroll-behavior: smooth;
  }
  body {
  min-height: 100vh;
  margin: 0;
  overflow-x: hidden;
  background: var(--bg);
  color: var(--text);
  font-family:
  Inter,
  ui-sans-serif,
  system-ui,
  -apple-system,
  BlinkMacSystemFont,
  "Segoe UI",
  sans-serif;
  transition:
  background-color 0.3s ease,
  color 0.3s ease;
  }
  button,
  input {
  font: inherit;
  }
  button {
  border: 0;
  }
  button:focus-visible,
  input:focus-visible,
  a:focus-visible,
  label:focus-visible {
  outline: 3px solid color-mix(in srgb, var(--primary) 45%, transparent);
  outline-offset: 3px;
  }
  :root {
  color-scheme: light;
  --bg: #f7f5f2;
  --surface: rgba(255, 255, 255, 0.82);
  --surface-solid: #fff;
  --surface-soft: #f5f3ef;
  --text: #303438;
  --text-soft: #72777a;
  --text-muted: #969b9d;
  --line: #e8e5df;
  --primary: #88a99e;
  --primary-dark: #678d80;
  --primary-soft: #e4efeb;
  --peach: #efc6b7;
  --peach-soft: #f8e7df;
  --lavender: #cfc7e6;
  --lavender-soft: #eeeaf6;
  --yellow: #e7d89d;
  --yellow-soft: #f6f0d8;
  --blue: #b8d4dd;
  --blue-soft: #e6f0f3;
  --danger: #c97878;
  --danger-soft: #f8e4e4;
  --shadow: 0 24px 70px rgba(71, 69, 64, 0.09);
  --shadow-soft: 0 10px 35px rgba(71, 69, 64, 0.07);
  --radius-xl: 32px;
  --radius-lg: 24px;
  --radius-md: 17px;
  --radius-sm: 12px;
  }
  :root[data-theme="dark"] {
  color-scheme: dark;
  --bg: #1b1d1f;
  --surface: rgba(39, 42, 44, 0.9);
  --surface-solid: #282b2d;
  --surface-soft: #232628;
  --text: #f1f0ec;
  --text-soft: #b6b9b8;
  --text-muted: #858b8a;
  --line: #3b3e40;
  --primary: #91b9ab;
  --primary-dark: #a9c9bf;
  --primary-soft: #30413c;
  --peach: #d9a895;
  --peach-soft: #46332e;
  --lavender: #bcb2d9;
  --lavender-soft: #39344a;
  --yellow: #d7c889;
  --yellow-soft: #423e2d;
  --blue: #9fc5d0;
  --blue-soft: #2d3b40;
  --danger: #dc9191;
  --danger-soft: #4a3030;
  --shadow: 0 25px 70px rgba(0, 0, 0, 0.3);
  --shadow-soft: 0 12px 35px rgba(0, 0, 0, 0.22);
  }
  .page-background {
  position: fixed;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
  z-index: -1;
  }
  .background-shape {
  position: absolute;
  display: block;
  border-radius: 50%;
  opacity: 0.48;
  filter: blur(1px);
  animation: floatShape 14s ease-in-out infinite;
  }
  .shape-one {
  width: 420px;
  height: 420px;
  top: -180px;
  right: -120px;
  background: var(--lavender-soft);
  }
  .shape-two {
  width: 330px;
  height: 330px;
  bottom: -120px;
  left: -100px;
  background: var(--peach-soft);
  animation-delay: -5s;
  }
  .shape-three {
  width: 220px;
  height: 220px;
  top: 48%;
  right: 32%;
  background: var(--primary-soft);
  animation-delay: -9s;
  }
  @keyframes floatShape {
  0%,
  100% {
  transform: translate3d(0, 0, 0) scale(1);
  }
  50% {
  transform: translate3d(20px, -18px, 0) scale(1.04);
  }
  }
  .app-shell {
  width: min(1420px, calc(100% - 48px));
  margin: 0 auto;
  padding: 28px 0 24px;
  }
  .site-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  margin-bottom: 28px;
  }
  .brand {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  color: var(--text);
  text-decoration: none;
  }
  .brand-symbol {
  position: relative;
  width: 34px;
  height: 34px;
  display: block;
  }
  .brand-symbol i {
  position: absolute;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--primary);
  box-shadow: 0 0 0 4px var(--primary-soft);
  }
  .brand-symbol i:nth-child(1) {
  top: 3px;
  left: 12px;
  }
  .brand-symbol i:nth-child(2) {
  top: 12px;
  left: 3px;
  background: var(--peach);
  }
  .brand-symbol i:nth-child(3) {
  top: 12px;
  right: 3px;
  background: var(--lavender);
  }
  .brand-symbol i:nth-child(4) {
  bottom: 3px;
  left: 7px;
  background: var(--yellow);
  }
  .brand-symbol i:nth-child(5) {
  right: 7px;
  bottom: 3px;
  background: var(--blue);
  }
  .brand-name {
  font-size: 18px;
  font-weight: 800;
  }
  .header-actions {
  display: flex;
  align-items: center;
  gap: 18px;
  }
  .header-description {
  color: var(--text-muted);
  font-size: 13px;
  }
  .language-toggle {
  min-width: 42px;
  height: 32px;
  padding: 0 10px;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: var(--surface-solid);
  color: var(--text);
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.08em;
  cursor: pointer;
  }
  .theme-switch {
  position: absolute;
  width: 1px;
  height: 1px;
  opacity: 0;
  }
  .theme-toggle {
  position: relative;
  width: 54px;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 4px 7px;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: var(--surface);
  color: var(--text-soft);
  cursor: pointer;
  }
  .theme-toggle::after {
  content: "";
  position: absolute;
  top: 3px;
  left: 3px;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: var(--surface-solid);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.12);
  transition: transform 0.3s ease;
  }
  :root[data-theme="dark"] .theme-toggle::after {
  transform: translateX(24px);
  }
  .theme-icon {
  position: relative;
  z-index: 1;
  font-size: 13px;
  }
  .site-footer {
  display: flex;
  justify-content: space-between;
  padding: 20px 4px 0;
  color: var(--text-muted);
  font-size: 9px;
  }
  .site-footer span:first-child {
  font-weight: 800;
  }
  [hidden] {
  display: none !important;
  }
  @media (max-width: 760px) {
  .app-shell {
  width: min(calc(100% - 24px), 700px);
  padding-top: 15px;
  }
  .site-header {
  margin-bottom: 15px;
  }
  .header-description {
  display: none;
  }
  }
  @media (max-width: 480px) {
  .app-shell {
  width: calc(100% - 16px);
  }
  .brand-name {
  font-size: 16px;
  }
  .site-footer {
  align-items: flex-start;
  flex-direction: column;
  gap: 6px;
  }
  }
  @media (prefers-reduced-motion: reduce) {
  _,
  _::before,
  \*::after {
  scroll-behavior: auto !important;
  animation-duration: 0.01ms !important;
  animation-iteration-count: 1 !important;
  transition-duration: 0.01ms !important;
  }
  }

================================================
FILE: frontend/js/account.js
================================================
let accountUser = null;
let accountMenuOpen = false;
let accountCallbacks = {};

function applyTheme(theme) {
document.documentElement.dataset.theme = theme;
const checkbox = document.getElementById("theme-switch");
const dark = theme === "dark";
checkbox.checked = dark;
const toggle = document.getElementById("theme-toggle");
toggle.querySelector(".theme-icon").textContent = dark ? "☀" : "☾";
const isSpanish = (window.PasspointsCurrentLanguage || "es") === "es";
toggle.setAttribute(
"aria-label",
dark
? isSpanish ? "Cambiar a modo claro" : "Switch to light mode"
: isSpanish ? "Cambiar a modo oscuro" : "Switch to dark mode",
);
toggle.title = dark
? isSpanish ? "Modo claro" : "Light mode"
: isSpanish ? "Modo oscuro" : "Dark mode";
localStorage.setItem("passpoints-theme", theme);
updateThemeLabel();
}

function initializeAccount(callbacks) {
accountCallbacks = callbacks;
const mount = document.getElementById("account-mount");
const trigger = document.getElementById("account-trigger");
const panel = document.getElementById("account-panel");
const savedTheme = localStorage.getItem("passpoints-theme");
const preferredTheme = window.matchMedia("(prefers-color-scheme: dark)")
.matches
? "dark"
: "light";
applyTheme(
savedTheme === "dark" || savedTheme === "light"
? savedTheme
: preferredTheme,
);
document
.getElementById("theme-switch")
.addEventListener("change", (event) => {
applyTheme(event.currentTarget.checked ? "dark" : "light");
});
trigger.addEventListener("click", () => setAccountMenuOpen(!accountMenuOpen));
document.addEventListener("click", (event) => {
if (accountMenuOpen && !mount.contains(event.target))
setAccountMenuOpen(false);
});
document.addEventListener("keydown", (event) => {
if (event.key === "Escape") {
setAccountMenuOpen(false);
closeAccountDialog();
}
});
panel.addEventListener("click", (event) => {
const action = event.target.closest("[data-account-action]")?.dataset
.accountAction;
if (!action) return;
if (action === "appearance") {
const theme =
document.documentElement.dataset.theme === "dark" ? "light" : "dark";
accountCallbacks.onThemeChange(theme);
updateThemeLabel();
return;
}
setAccountMenuOpen(false);
showAccountDialog(action);
});
document
.getElementById("account-logout")
.addEventListener("click", accountCallbacks.onLogout);
document
.getElementById("account-dialog")
.addEventListener("click", (event) => {
if (event.target.closest("[data-close-account]")) closeAccountDialog();
});
updateThemeLabel();
}

function setAccountMenuOpen(open) {
accountMenuOpen = open;
const panel = document.getElementById("account-panel");
const trigger = document.getElementById("account-trigger");
panel.hidden = !open;
trigger.setAttribute("aria-expanded", String(open));
}

function closeAccountMenu() {
if (document.getElementById("account-panel")) setAccountMenuOpen(false);
}

function updateAccountUser(user) {
accountUser = user;
if (!user) return;
const initial = user.username.trim().charAt(0).toLocaleUpperCase("es");
document.getElementById("account-avatar").textContent = initial;
document.getElementById("account-panel-avatar").textContent = initial;
document.getElementById("account-trigger-name").textContent = user.username;
document.getElementById("account-name").textContent = user.username;
document.getElementById("account-email").textContent = user.email;
updateThemeLabel();
}

function updateThemeLabel() {
const label = document.getElementById("account-theme-label");
if (label) {
const isDark = document.documentElement.dataset.theme === "dark";
const currentLanguage = window.PasspointsCurrentLanguage || "es";
label.textContent =
currentLanguage === "es"
? (isDark ? "Claro" : "Oscuro")
: (isDark ? "Light" : "Dark");
}
}

function showAccountDialog(action) {
const dialog = document.getElementById("account-dialog");
const title = document.getElementById("account-dialog-title");
const content = document.getElementById("account-dialog-content");
const titles = {
profile: window.PasspointsCurrentLanguage === "es" ? "Mi perfil" : "My profile",
security: window.PasspointsCurrentLanguage === "es" ? "Seguridad" : "Security",
about: window.PasspointsCurrentLanguage === "es" ? "Acerca de Passpoints" : "About Passpoints",
};
title.textContent = titles[action];
content.replaceChildren();

if (action === "profile") {
const details = document.createElement("dl");
details.className = "profile-details";
for (const [label, value] of [
[window.PasspointsCurrentLanguage === "es" ? "Nombre" : "Name", accountUser.username],
[window.PasspointsCurrentLanguage === "es" ? "Correo electrónico" : "Email", accountUser.email],
]) {
const row = document.createElement("div");
const term = document.createElement("dt");
const description = document.createElement("dd");
term.textContent = label;
description.textContent = value;
row.append(term, description);
details.appendChild(row);
}
content.appendChild(details);
} else {
const paragraphs =
action === "security"
? [
window.PasspointsCurrentLanguage === "es"
? "Tu cuenta utiliza autenticación gráfica con una imagen y cinco puntos en un orden específico."
: "Your account uses graphical authentication with one image and five points in a specific order.",
window.PasspointsCurrentLanguage === "es"
? "La selección utilizada se conserva solo durante esta sesión en la aplicación."
: "The selected pattern is kept only for this session in the app.",
]
: [
window.PasspointsCurrentLanguage === "es"
? "Passpoints es un proyecto de investigación sobre autenticación gráfica y análisis de patrones de selección."
: "Passpoints is a research project on graphical authentication and selection pattern analysis.",
];
paragraphs.forEach((text) => {
const paragraph = document.createElement("p");
paragraph.textContent = text;
content.appendChild(paragraph);
});
}
dialog.hidden = false;
dialog.querySelector(".account-dialog-close").focus();
}

function closeAccountDialog() {
const dialog = document.getElementById("account-dialog");
if (dialog) dialog.hidden = true;
}

================================================
FILE: frontend/js/api.js
================================================
const API_ORIGIN = "http://127.0.0.1:8001";
const ANALYSIS_URL = `${API_ORIGIN}/api/v1/analysis`;

class ApiError extends Error {
constructor(status, detail) {
super(detail);
this.status = status;
}
}

async function requestJson(url, payload, method = "POST", headers = {}) {
let response;
try {
response = await fetch(url, {
method,
headers: {
...(payload ? { "Content-Type": "application/json" } : {}),
...headers,
},
...(payload ? { body: JSON.stringify(payload) } : {}),
});
} catch (error) {
console.error("Passpoints API connection error:", error);
throw new ApiError(0, "connection");
}

let data = {};
if (response.status !== 204) {
try {
data = await response.json();
} catch (error) {
console.error("Passpoints API returned a non-JSON response:", error);
}
}
if (!response.ok) {
console.error("Passpoints API request failed:", response.status, data);

    // LOG DETALLADO PARA DEPURACIÓN
    console.log("Detalles del error recibido:", data);

    const detail = Array.isArray(data.errors)
      ? data.errors
          .map(({ field, message }) =>
            [field, message].filter(Boolean).join(": "),
          )
          .join("; ")
      : Array.isArray(data.detail)
        ? data.detail.map((error) => `${error.loc[1]}: ${error.msg}`).join("; ") // Mejoramos el detalle de Pydantic
        : (data.message ?? data.detail ?? data.error ?? "request_failed");
    throw new ApiError(response.status, detail);

}
return data;
}

function authPayload(image, points) {
return {
image_id: image.id,
image_width: image.width,
image_height: image.height,
points,
};
}

async function analyzeSelection(
image,
points,
methods = ["delaunay_statistical"],
) {
const selectedMethods =
methods && methods.length > 0 ? methods : ["delaunay_statistical"];
return requestJson(ANALYSIS_URL, {
image_width: image.width,
image_height: image.height,
alpha: 0.05,
points,
methods: selectedMethods,
});
}

async function registerAccount(
username,
email,
image,
points,
confirmationPoints = null,
repetitionCount = null,
toleranceMode = "adaptive",
toleranceRadius = null,
) {
const payload = {
username,
email,
...authPayload(image, points),
tolerance_mode: toleranceMode,
};
if (toleranceMode === "manual") {
payload.tolerance_radius = toleranceRadius;
}
if (confirmationPoints && confirmationPoints.length > 0) {
payload.confirmation_points = confirmationPoints;
}
if (repetitionCount !== null) {
payload.repetition_count = repetitionCount;
}
return requestJson(`${API_ORIGIN}/auth/register`, payload);
}

async function registerRepetition(registrationId, points) {
return requestJson(
`${API_ORIGIN}/auth/register/${encodeURIComponent(registrationId)}/repetitions`,
{ points },
);
}

async function cancelRegistration(registrationId) {
return requestJson(
`${API_ORIGIN}/auth/register/${encodeURIComponent(registrationId)}`,
undefined,
"DELETE",
);
}

async function authenticate(email, image, points) {
return requestJson(`${API_ORIGIN}/auth/login`, {
email,
...authPayload(image, points),
});
}

async function getLoginImageOptions(email, imageIds) {
return requestJson(`${API_ORIGIN}/auth/login-images`, {
email,
image_ids: imageIds,
});
}

async function getRepetitionHistory(accessToken) {
return requestJson(`${API_ORIGIN}/auth/repetition-history`, undefined, "GET", {
Authorization: `Bearer ${accessToken}`,
});
}

================================================
FILE: frontend/js/app.js
================================================
const LANGUAGE_STORAGE_KEY = "passpoints-language";

window.PasspointsTranslations = {
es: {
headerSubtitle: "Autenticación gráfica",
footerSubtitle: "Proyecto de investigación en seguridad gráfica",
authViewTitle: "Una contraseña que se dibuja.",
authViewTitleLogin: "Vuelve a tu imagen.",
authIntro:
"Utiliza una imagen y una secuencia de cinco puntos que solo tú conozcas.",
registerTab: "Crear cuenta",
loginTab: "Iniciar sesión",
userAccess: "Acceso",
usernameLabel: "Nombre de usuario",
usernamePlaceholder: "Tu nombre",
emailLabel: "Correo electrónico",
emailPlaceholder: "nombre@ejemplo.com",
chooseImage: "Elige tu imagen",
chooseImageHint: "Selecciona una escena que puedas recordar.",
refreshImages: "Cambiar imágenes",
imageStatus: "Sin seleccionar",
createSequence: "Crea tu secuencia",
repeatSequence: "Repite tu secuencia",
sequencePrompt: "Selecciona exactamente cinco puntos.",
toleranceMethod: "Método de tolerancia",
toleranceMethodHint:
"Elige si quieres ajustar la tolerancia automáticamente o definirla tú.",
adaptiveTolerance: "Automática",
manualTolerance: "Manual",
toleranceRadius: "Radio de tolerancia",
toleranceRadiusHint:
"Selecciona un radio entre 5 y 30 píxeles. Los puntos deben estar separados por más del doble del radio.",
selectionHint:
"Primero selecciona una imagen y después marca cinco lugares en el orden que prefieras.",
repeatSequenceHint:
"Selecciona los mismos cinco puntos en el mismo orden.",
passwordConfirmationProgress: "Repeticiones restantes: {n}.",
passwordConfirmedTitle: "Contraseña confirmada",
passwordConfirmedHint: "Ya puedes crear tu cuenta.",
passwordConfirmed: "La secuencia se confirmó correctamente.",
pickImageStage: "Selecciona una imagen",
imageStageHint: "Aquí aparecerá tu escena",
resetPoints: "Reiniciar",
undoPoint: "Deshacer el último punto",
analysisMethods: "Métodos de análisis",
analysisMethodsHint:
"Opcional: selecciona uno o varios métodos si quieres analizar tu contraseña.",
detectedBy: "Detectado por",
unknownPattern: "Patrón detectado",
delaunayMethodLabel: "Delaunay",
distanceHullMethodLabel: "Distancia media + convex hull",
analyzeSelection: "Analizar selección",
analyzingSelection: "Analizando",
savePassword: "Guardar contraseña",
repeatPassword: "Repetir contraseña",
restartPassword: "Guardar otra contraseña",
passwordMismatch: "La secuencia no coincide. Inténtalo de nuevo.",
passwordMismatchPersistent:
"La secuencia sigue sin coincidir. ¿Quieres guardar una contraseña nueva? Puedes reintentar o cambiar la contraseña inicial.",
createAccount: "Crear cuenta",
creatingAccount: "Creando cuenta",
signIn: "Iniciar sesión",
authenticating: "Autenticando",
weakPatternModalLabel: "PATRÓN DÉBIL",
weakPatternModalTip:
"Distribuye los puntos por diferentes zonas de la imagen.",
patternModalClose: "Cerrar explicación",
patternModalTipLabel: "Consejo",
panelInfoAriaLabel: "Información sobre Passpoints",
pointFeedbackWaiting: "Aún no hay puntos seleccionados.",
pointFeedbackComplete: "Secuencia completa. Ya puedes analizarla.",
pointFeedbackRemainingOne: "Selecciona 1 punto más.",
pointFeedbackRemainingMany: "Selecciona {count} puntos más.",
pointFeedbackAccepted:
"Selección aceptada por el análisis. Ya puedes guardar la contraseña.",
securitySection: "SEGURIDAD",
securityHeading: "Una contraseña más difícil de predecir",
securityIntro:
"El análisis comprueba si tus cinco puntos forman patrones demasiado fáciles de anticipar.",
patternGrouped: "Agrupado",
patternGroupDescription: "Puntos demasiado concentrados.",
patternLine: "Line / Diag",
patternLineDescription: "Puntos alineados en línea o diagonal.",
patternRegular: "Regular",
patternRegularDescription: "Puntos separados de forma uniforme.",
patternAngular: "Angular",
patternAngularDescription: "Una estructura geométrica ordenada.",
patternDescription: "Ver más",
visualBadge: "SEGURIDAD GRÁFICA",
visualSummary: "5 puntos",
visualSequence: "1 secuencia",
homeSpace: "ESPACIO PERSONAL",
homeTitle: "Tu espacio de seguridad gráfica.",
homeIntro:
"Explora información, recursos y novedades sobre autenticación gráfica.",
homeConceptIndex: "01 / CONCEPTO",
homeConceptTitle: "¿Qué es una contraseña gráfica?",
homeConceptText:
"En lugar de recordar una cadena de caracteres, reconoces una imagen y reproduces una secuencia de puntos que elegiste sobre ella.",
homeSequenceIndex: "02 / TU SECUENCIA",
homeSequenceTitle: "Una imagen, cinco puntos",
homeSequenceText:
"La imagen sirve como referencia visual. El orden de los cinco puntos forma parte de tu credencial.",
homeAnalysisIndex: "03 / ANÁLISIS",
homeAnalysisTitle: "¿Por qué analizamos tus puntos?",
homeAnalysisText:
"El análisis busca patrones geométricos conocidos que podrían volver una selección más predecible.",
passpointLabel: "TU PASSPOINT",
credentialProtected: "Contraseña protegida",
sequenceLabel: "SECUENCIA DE CINCO PUNTOS",
securityDetails: "Revisar información de seguridad",
knowPasspoints: "CONOCE PASSPOINTS",
securityRemember: "Seguridad que puedes recordar",
continueExploring: "PARA SEGUIR EXPLORANDO",
resourcesTitle: "Recursos",
researchLabel: "Investigación",
researchDescription: "Principios y contexto de autenticación gráfica",
videosLabel: "Videos",
videosDescription: "Material audiovisual sobre seguridad digital",
readingLabel: "Lecturas",
readingDescription: "Conceptos para entender el análisis de patrones",
resourcesNote: "Recursos informativos del proyecto Passpoints.",
accountSecurity: "SEGURIDAD DE TU CUENTA",
graphicalAccess: "Acceso gráfico activo",
sessionAuthenticated: "Tu sesión está autenticada",
graphicalAuth: "Autenticación gráfica",
validatedMessage:
"Tu imagen y la secuencia de puntos se validaron correctamente.",
didYouKnow: "¿SABÍAS QUE...?",
pointOrder: "El orden de los puntos es tan importante como su posición.",
pointsInSequence: "puntos en secuencia",
repetitionHistoryTitle: "Tu práctica durante el registro",
repetitionHistoryIntro:
"El gráfico resume cómo avanzó tu racha al repetir la secuencia para crear la cuenta.",
repetitionHistoryLoading: "Cargando historial de repeticiones…",
repetitionHistoryUnavailable:
"No hay historial detallado para este usuario. Los intentos anteriores a este registro no se conservaron.",
repetitionHistoryError: "No se pudo cargar el historial de repeticiones.",
repetitionAttempts: "Intentos totales",
repetitionFailures: "Fallos",
repetitionGoal: "Intentos hasta la meta",
repetitionGoalUnavailable: "No alcanzada",
repetitionChartTitle: "Intentos y racha consecutiva",
repetitionChartDescription:
"Cada punto muestra la racha consecutiva después de un intento. Los puntos verdes son aciertos y los rojos son fallos. La línea superior marca la meta de tres.",
repetitionCorrect: "Acierto",
repetitionFailure: "Fallo",
repetitionGoalLine: "Meta: 3 aciertos consecutivos",
repetitionConclusionTitle: "Conclusión",
repetitionConclusionReached:
"Alcanzaste tres aciertos consecutivos en {n} intentos y tuviste {failures} fallos. Esto describe únicamente la repetición durante el registro; no es una medida general de la seguridad de tu contraseña.",
repetitionConclusionNoGoal:
"El historial disponible no muestra cuándo se alcanzó la meta. Estos datos describen únicamente la repetición durante el registro y no miden la seguridad general de tu contraseña.",
repetitionAxisAttempts: "Intento",
repetitionAxisStreak: "Racha",
theProject: "EL PROYECTO",
projectDescription:
"Proyecto de investigación sobre autenticación gráfica y evaluación de patrones.",
myAccount: "Mi cuenta",
accountMenu: "Mi cuenta",
passwordConfirmationTitle: "¡Secuencia aceptada!",
passwordConfirmationHint: "Repite la secuencia. Te faltan {n} veces.",
passwordConfirmationLast: "Repite la secuencia una última vez.",
passwordConfirmationWrongTitle: "La secuencia no coincide",
passwordConfirmationWrongHint: "La racha se reinició. Repite correctamente {n} veces seguidas.",
passwordConfirmationAdaptiveStart: "Secuencia guardada. Repítela dos veces para adaptar automáticamente la tolerancia.",
passwordConfirmationAdaptiveProgress: "Bien. Repítela {n} veces más; la tolerancia se está ajustando a tus puntos.",
passwordConfirmationAdaptiveRetry: "La secuencia no coincidió y la racha se reinició. Repítela correctamente {n} veces; la tolerancia se ajustará durante las confirmaciones.",
passwordConfirmationManualProgress:
"Bien. Repítela {n} veces más; se conservará el radio de tolerancia que elegiste.",
passwordConfirmationManualRetry:
"La secuencia no coincidió y la racha se reinició. Repítela correctamente {n} veces; se mantendrá el radio que elegiste.",
changePassword: "Cambiar contraseña",
passwordConfirmationButton: "Continuar",
pointsTooClose: "Los puntos están demasiado cerca. Sepáralos más para que sus zonas de tolerancia no se superpongan.",
profile: "Mi perfil",
security: "Seguridad",
appearance: "Apariencia",
about: "Acerca de Passpoints",
logout: "Cerrar sesión",
viewProfile: "Mi perfil",
viewSecurity: "Seguridad",
viewAbout: "Acerca de Passpoints",
languageSwitch: "Cambiar idioma",
themeLight: "Claro",
themeDark: "Oscuro",
themeToggleLight: "Cambiar a modo claro",
themeToggleDark: "Cambiar a modo oscuro",
profileNameLabel: "Nombre",
profileEmailLabel: "Correo electrónico",
profileCopy:
"Tu cuenta utiliza autenticación gráfica con una imagen y cinco puntos en un orden específico.",
securityCopy:
"La selección utilizada se conserva solo durante esta sesión en la aplicación.",
aboutCopy:
"Passpoints es un proyecto de investigación sobre autenticación gráfica y análisis de patrones de selección.",
visualPassword: "Tu contraseña",
visualSequenceTitle: "Una secuencia visual",
rememberPath: "Recuerda el camino, no la contraseña.",
sequenceProtected: "Secuencia protegida",
howItWorks: "¿Cómo funciona?",
howItWorksText:
"Elige una imagen, selecciona cinco puntos y utiliza la misma secuencia cada vez que quieras acceder.",
visualFeature: "Visual",
personalFeature: "Personal",
analyticalFeature: "Analizada",
easyToRemember: "Fácil de recordar",
ownSequence: "Tu propia secuencia",
detectPatterns: "Detectamos patrones",
passpointsHint: "Passpoints, home",
brandTitle: "Passpoints, home",
sectionTitle: "Autenticación",
homeSection: "Home",
footerBrand: "PASSPOINTS",
accountSummary: "Mi cuenta",
noSelection: "Sin seleccionar",
notSelected: "Sin seleccionar",
accountThemeLabelLight: "Claro",
accountThemeLabelDark: "Oscuro",
},
en: {
headerSubtitle: "Secure graphical authentication",
footerSubtitle: "Research project on graphical security",
authViewTitle: "A password you draw.",
authViewTitleLogin: "Back to your image.",
authIntro: "Use an image and a sequence of five points that only you know.",
registerTab: "Create account",
loginTab: "Sign in",
userAccess: "Access",
usernameLabel: "Username",
usernamePlaceholder: "Your name",
emailLabel: "Email",
emailPlaceholder: "name@example.com",
chooseImage: "Choose your image",
chooseImageHint: "Select a scene you can remember.",
refreshImages: "Randomize images",
imageStatus: "Not selected",
createSequence: "Create your sequence",
repeatSequence: "Repeat your sequence",
sequencePrompt: "Select exactly five points.",
toleranceMethod: "Tolerance method",
toleranceMethodHint:
"Choose whether to adjust tolerance automatically or set it yourself.",
adaptiveTolerance: "Automatic",
manualTolerance: "Manual",
toleranceRadius: "Tolerance radius",
toleranceRadiusHint:
"Choose a radius between 5 and 30 pixels. Points must be farther apart than twice the radius.",
selectionHint:
"First select an image and then mark five places in the order you prefer.",
repeatSequenceHint: "Select the same five points in the same order.",
passwordConfirmationProgress: "Confirmations remaining: {n}.",
passwordConfirmedTitle: "Password confirmed",
passwordConfirmedHint: "You can now create your account.",
passwordConfirmed: "The sequence was confirmed successfully.",
pickImageStage: "Select an image",
imageStageHint: "Your scene will appear here",
resetPoints: "Reset",
undoPoint: "Undo the last point",
analysisMethods: "Analysis methods",
analysisMethodsHint:
"Optional: select one or more methods if you want to analyze your password.",
detectedBy: "Detected by",
unknownPattern: "Detected pattern",
delaunayMethodLabel: "Delaunay",
distanceHullMethodLabel: "Mean distance + convex hull",
analyzeSelection: "Analyze selection",
analyzingSelection: "Analyzing",
savePassword: "Save password",
repeatPassword: "Repeat password",
restartPassword: "Save a different password",
passwordMismatch: "The sequence does not match. Please try again.",
passwordMismatchPersistent:
"The sequence still does not match. Would you like to save a new password? You can retry or change the initial password.",
createAccount: "Create account",
creatingAccount: "Creating account",
signIn: "Sign in",
authenticating: "Authenticating",
weakPatternModalLabel: "WEAK PATTERN",
weakPatternModalTip:
"Spread the points across different areas of the image.",
patternModalClose: "Close explanation",
patternModalTipLabel: "Tip",
panelInfoAriaLabel: "Information about Passpoints",
pointFeedbackWaiting: "No points selected yet.",
pointFeedbackComplete: "Sequence complete. You can analyze it.",
pointFeedbackRemainingOne: "Select 1 more point.",
pointFeedbackRemainingMany: "Select {count} more points.",
pointFeedbackAccepted:
"Selection accepted by the analysis. You can now save your password.",
securitySection: "SECURITY",
securityHeading: "A password that is harder to predict",
securityIntro:
"The analysis checks whether your five points form patterns that are too easy to anticipate.",
patternGrouped: "Grouped",
patternGroupDescription: "Points clustered too closely.",
patternLine: "Line / Diag",
patternLineDescription: "Points aligned in a line or diagonal.",
patternRegular: "Regular",
patternRegularDescription: "Points spaced too evenly.",
patternAngular: "Angular",
patternAngularDescription: "A highly ordered geometric structure.",
patternDescription: "See explanation",
visualBadge: "GRAPHICAL SECURITY",
visualSummary: "5 points",
visualSequence: "1 sequence",
homeSpace: "PERSONAL SPACE",
homeTitle: "Your graphical security space.",
homeIntro:
"Explore information, resources, and updates about graphical authentication.",
homeConceptIndex: "01 / CONCEPT",
homeConceptTitle: "What is a graphical password?",
homeConceptText:
"Instead of remembering a string of characters, you recognize an image and reproduce a sequence of points you chose on it.",
homeSequenceIndex: "02 / YOUR SEQUENCE",
homeSequenceTitle: "One image, five points",
homeSequenceText:
"The image acts as a visual reference. The order of the five points is part of your credential.",
homeAnalysisIndex: "03 / ANALYSIS",
homeAnalysisTitle: "Why do we analyze your points?",
homeAnalysisText:
"The analysis looks for known geometric patterns that could make a selection more predictable.",
passpointLabel: "YOUR PASSPOINT",
credentialProtected: "Protected password",
sequenceLabel: "SEQUENCE OF FIVE POINTS",
securityDetails: "Review security information",
knowPasspoints: "DISCOVER PASSPOINTS",
securityRemember: "Security you can remember",
continueExploring: "KEEP EXPLORING",
resourcesTitle: "Resources",
researchLabel: "Research",
researchDescription: "Principles and context of graphical authentication",
videosLabel: "Videos",
videosDescription: "Audio-visual material on digital security",
readingLabel: "Readings",
readingDescription: "Concepts to understand pattern analysis",
resourcesNote: "Informative resources from the Passpoints project.",
accountSecurity: "YOUR ACCOUNT SECURITY",
graphicalAccess: "Active graphical access",
sessionAuthenticated: "Your session is authenticated",
graphicalAuth: "Graphical authentication",
validatedMessage:
"Your image and point sequence were validated successfully.",
didYouKnow: "DID YOU KNOW...?",
pointOrder: "The order of the points matters as much as their position.",
pointsInSequence: "points in sequence",
repetitionHistoryTitle: "Your registration practice",
repetitionHistoryIntro:
"This chart summarizes how your streak progressed while repeating the sequence to create your account.",
repetitionHistoryLoading: "Loading repetition history…",
repetitionHistoryUnavailable:
"There is no detailed history for this user. Attempts from before this registration were not retained.",
repetitionHistoryError: "The repetition history could not be loaded.",
repetitionAttempts: "Total attempts",
repetitionFailures: "Failures",
repetitionGoal: "Attempts to reach goal",
repetitionGoalUnavailable: "Not reached",
repetitionChartTitle: "Attempts and consecutive streak",
repetitionChartDescription:
"Each point shows the consecutive streak after an attempt. Green points are correct and red points are failures. The top line marks the goal of three.",
repetitionCorrect: "Correct",
repetitionFailure: "Failure",
repetitionGoalLine: "Goal: 3 consecutive correct attempts",
repetitionConclusionTitle: "Conclusion",
repetitionConclusionReached:
"You reached three consecutive correct attempts in {n} attempts, with {failures} failures. This describes repetition during registration only; it is not a general measure of your password's security.",
repetitionConclusionNoGoal:
"The available history does not show when the goal was reached. These data describe repetition during registration only and do not measure your password's overall security.",
repetitionAxisAttempts: "Attempt",
repetitionAxisStreak: "Streak",
theProject: "THE PROJECT",
projectDescription:
"Research project on graphical authentication and pattern evaluation.",
myAccount: "My account",
accountMenu: "My account",
profile: "My profile",
security: "Security",
appearance: "Appearance",
about: "About Passpoints",
logout: "Log out",
viewProfile: "My profile",
viewSecurity: "Security",
viewAbout: "About Passpoints",
languageSwitch: "Change language",
themeLight: "Light",
themeDark: "Dark",
themeToggleLight: "Switch to light mode",
themeToggleDark: "Switch to dark mode",
profileNameLabel: "Name",
profileEmailLabel: "Email",
profileCopy:
"Your account uses graphical authentication with one image and five points in a specific order.",
securityCopy:
"The selected pattern is only kept during this session in the app.",
aboutCopy:
"Passpoints is a research project on graphical authentication and selection pattern analysis.",
visualPassword: "Your password",
visualSequenceTitle: "A visual sequence",
rememberPath: "Remember the path, not the password.",
sequenceProtected: "Protected sequence",
howItWorks: "How it works",
howItWorksText:
"Choose an image, select five points, and use the same sequence every time you access the app.",
visualFeature: "Visual",
personalFeature: "Personal",
analyticalFeature: "Analyzed",
easyToRemember: "Easy to remember",
ownSequence: "Your own sequence",
detectPatterns: "We detect patterns",
passpointsHint: "Passpoints, home",
brandTitle: "Passpoints, home",
sectionTitle: "Authentication",
homeSection: "Home",
footerBrand: "PASSPOINTS",
accountSummary: "My account",
noSelection: "No selection",
notSelected: "Not selected",
accountThemeLabelLight: "Light",
accountThemeLabelDark: "Dark",
passwordConfirmationTitle: "Sequence accepted!",
passwordConfirmationHint: "Repeat the sequence. You have {n} times left.",
passwordConfirmationLast: "Repeat the sequence one last time.",
passwordConfirmationWrongTitle: "The sequence does not match",
passwordConfirmationWrongHint: "Your streak was reset. Repeat the sequence correctly {n} times in a row.",
passwordConfirmationAdaptiveStart: "Sequence saved. Repeat it twice to automatically adapt the tolerance.",
passwordConfirmationAdaptiveProgress: "Good. Repeat it {n} more times; the tolerance is adapting to your points.",
passwordConfirmationAdaptiveRetry: "The sequence did not match and the streak was reset. Repeat it correctly {n} times; the tolerance will adapt during confirmation.",
passwordConfirmationManualProgress:
"Good. Repeat it {n} more times; your chosen tolerance radius will stay fixed.",
passwordConfirmationManualRetry:
"The sequence did not match and the streak was reset. Repeat it correctly {n} times; your chosen radius will stay fixed.",
changePassword: "Change password",
passwordConfirmationButton: "Continue",
pointsTooClose: "The points are too close. Move them farther apart so their tolerance areas do not overlap.",
},
};

window.PasspointsCurrentLanguage =
localStorage.getItem(LANGUAGE_STORAGE_KEY) || "es";

function t(key, params = {}) {
const language = window.PasspointsCurrentLanguage || "es";
let translation = window.PasspointsTranslations?.[language]?.[key] || key;

Object.entries(params).forEach(([key, value]) => {
translation = translation.replace(`{${key}}`, value);
});

return translation;
}

function applyLanguageStrings() {
document.querySelectorAll("[data-i18n]").forEach((element) => {
const key = element.dataset.i18n;
if (key && t(key) !== key) {
element.textContent = t(key);
}
});
document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
const key = element.dataset.i18nPlaceholder;
if (key && t(key) !== key) {
element.placeholder = t(key);
}
});
document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
const key = element.dataset.i18nAriaLabel;
if (key && t(key) !== key) {
element.setAttribute("aria-label", t(key));
}
});
const languageToggle = document.getElementById("language-toggle");
if (languageToggle) {
languageToggle.textContent =
window.PasspointsCurrentLanguage === "es" ? "EN" : "ES";
languageToggle.setAttribute(
"aria-label",
window.PasspointsCurrentLanguage === "es"
? "Switch language to English"
: "Cambiar idioma a español",
);
languageToggle.title =
window.PasspointsCurrentLanguage === "es" ? "English" : "Español";
}
}

function setLanguage(language) {
const nextLanguage = language === "en" ? "en" : "es";
window.PasspointsCurrentLanguage = nextLanguage;
localStorage.setItem(LANGUAGE_STORAGE_KEY, nextLanguage);
document.documentElement.lang = nextLanguage;
applyLanguageStrings();
document.dispatchEvent(new CustomEvent("language-changed"));
if (typeof window.refreshLanguageUI === "function") {
window.refreshLanguageUI();
}
}

window.refreshLanguageUI = function refreshLanguageUI() {
if (typeof window.renderHome === "function") {
const current = window.currentUserState || null;
if (current) {
window.renderHome(current);
if (typeof window.updateAccountUser === "function") {
window.updateAccountUser(current.user);
}
}
}
};

let currentUser = null;

const AUTHENTICATED_STATE_KEY = "passpoints_authenticated_state";

function showView(viewName, { scroll = true } = {}) {
const authView = document.getElementById("auth-view");
const homeView = document.getElementById("home-view");
const authenticated = viewName === "home";
authView.hidden = authenticated;
homeView.hidden = !authenticated;
if (scroll) window.scrollTo({ top: 0, behavior: "smooth" });
}

async function loadView(viewName) {
const target = document.getElementById(`${viewName}-view`);
const response = await fetch(`views/${viewName}.html`);
if (!response.ok) throw new Error(`No se pudo cargar la vista ${viewName}.`);
target.innerHTML = await response.text();
applyLanguageStrings();
}

function handleAuthenticated(userState) {
currentUser = userState;
window.currentUserState = userState;
try {
sessionStorage.setItem(
AUTHENTICATED_STATE_KEY,
JSON.stringify({
user: userState.user,
imageId: userState.image.id,
fractions: userState.fractions,
registered: userState.registered,
}),
);
} catch (error) {
console.error("Could not preserve the authenticated feed state:", error);
}
renderHome(currentUser);
updateAccountUser(currentUser.user);
showView("home");
loadRepetitionHistory();
}

async function loadRepetitionHistory() {
const token = sessionStorage.getItem("passpoints_access_token");
if (!token || !currentUser) return;
try {
const history = await getRepetitionHistory(token);
if (sessionStorage.getItem("passpoints_access_token") !== token) return;
currentUser.repetitionHistory = history;
window.currentUserState = currentUser;
renderHome(currentUser);
} catch (error) {
console.error("Could not load repetition history:", error);
if (
sessionStorage.getItem("passpoints_access_token") === token &&
typeof window.showRepetitionHistoryError === "function"
) {
window.showRepetitionHistoryError();
}
}
}

function logout() {
sessionStorage.removeItem("passpoints_access_token");
sessionStorage.removeItem(AUTHENTICATED_STATE_KEY);
sessionStorage.removeItem("passpoints_auth_progress");
currentUser = null;
window.currentUserState = null;
closeAccountMenu();
resetAuth();
sessionStorage.removeItem("passpoints_auth_progress");
showView("auth");
}

function restoreAuthenticatedState() {
const token = sessionStorage.getItem("passpoints_access_token");
const saved = sessionStorage.getItem(AUTHENTICATED_STATE_KEY);
if (!token || !saved) {
if (saved && !token) sessionStorage.removeItem(AUTHENTICATED_STATE_KEY);
return false;
}

try {
const state = JSON.parse(saved);
const image = getCatalogImage(state.imageId);
const fractionsAreValid =
Array.isArray(state.fractions) &&
state.fractions.length === 5 &&
state.fractions.every(
({ x, y } = {}) =>
Number.isFinite(x) &&
Number.isFinite(y) &&
x >= 0 &&
x <= 1 &&
y >= 0 &&
y <= 1,
);
if (
!image ||
!fractionsAreValid ||
typeof state.user?.id !== "string" ||
typeof state.user?.username !== "string" ||
typeof state.user?.email !== "string" ||
typeof state.registered !== "boolean"
)
throw new Error("Saved authenticated state is incomplete.");

    currentUser = {
      user: state.user,
      image,
      fractions: state.fractions,
      security: null,
      registered: state.registered,
    };
    window.currentUserState = currentUser;
    renderHome(currentUser);
    updateAccountUser(currentUser.user);
    showView("home", { scroll: false });
    loadRepetitionHistory();
    return true;

} catch (error) {
console.error("Could not restore the authenticated feed state:", error);
sessionStorage.removeItem(AUTHENTICATED_STATE_KEY);
sessionStorage.removeItem("passpoints_access_token");
return false;
}
}

async function initializeApp() {
const languageToggle = document.getElementById("language-toggle");
if (languageToggle) {
languageToggle.addEventListener("click", () => {
setLanguage(window.PasspointsCurrentLanguage === "es" ? "en" : "es");
if (typeof window.refreshLanguageUI === "function")
window.refreshLanguageUI();
});
}

setLanguage(window.PasspointsCurrentLanguage);

await Promise.all([loadView("auth"), loadView("home")]);
const accountMount = document.getElementById("account-mount");
const accountResponse = await fetch("views/account.html");
if (!accountResponse.ok)
throw new Error("No se pudo cargar la vista account.");
accountMount.innerHTML = await accountResponse.text();

initializeImageSelector();
initializePointSelector();
const restoreForm = initializeAuth({ onAuthenticated: handleAuthenticated });
initializeHome();
initializeAccount({ onLogout: logout, onThemeChange: applyTheme });
applyLanguageStrings();
if (restoreAuthenticatedState()) return;
await restoreForm();
showView("auth", { scroll: false });
}

document.addEventListener("DOMContentLoaded", initializeApp, { once: true });

================================================
FILE: frontend/js/auth.js
================================================
function validateEmailAddress(value) {
const email = String(value ?? "").trim();
if (!email) return "emailRequired";
if (email.length < 5) return "emailTooShort";
if (email.length > 254) return "emailTooLong";

const emailPattern =
/^[A-Z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[A-Z0-9!#$%&'*+/=?^_`{|}~-]+)_@[A-Z0-9](?:[A-Z0-9-]{0,61}[A-Z0-9])?(?:\.[A-Z0-9](?:[A-Z0-9-]{0,61}[A-Z0-9])?)_\.[A-Z]{2,63}$/i;

return emailPattern.test(email) ? "" : "emailInvalid";
}

function initializeAuth({ onAuthenticated }) {
const AUTH_PROGRESS_KEY = "passpoints_auth_progress";
const authView = document.getElementById("auth-view");
const authForm = document.getElementById("auth-form");
const usernameInput = document.getElementById("username");
const emailInput = document.getElementById("email");
const usernameField = document.getElementById("username-field");
const registerTab = document.getElementById("register-tab");
const loginTab = document.getElementById("login-tab");
const weakPatterns = document.getElementById("weak-patterns");
const toleranceControls = document.getElementById("tolerance-controls");
const toleranceModeInputs = Array.from(
document.querySelectorAll(".tolerance-mode-input"),
);
const manualToleranceControls = document.getElementById(
"manual-tolerance-controls",
);
const toleranceRadiusInput = document.getElementById("tolerance-radius");
const toleranceRadiusValue = document.getElementById(
"tolerance-radius-value",
);
const analyzeButton = document.getElementById("analyze-button");
const analyzeLabel = document.getElementById("analyze-label");
const analyzeSpinner = document.getElementById("analyze-spinner");
const submitButton = document.getElementById("submit-button");
const submitLabel = document.getElementById("submit-label");
const submitSpinner = document.getElementById("submit-spinner");
const analysisFeedback = document.getElementById("analysis-feedback");
const requestFeedback = document.getElementById("request-feedback");
const selectionHint = document.getElementById("selection-hint");
const analysisMethodSelector = document.querySelector(
".analysis-method-selector",
);
const analysisMethodInputs = Array.from(
document.querySelectorAll(".analysis-method-input"),
);
const patternModal = document.getElementById("pattern-modal");
const patternModalClose = document.getElementById("pattern-modal-close");
const passwordStageStatus = document.getElementById("password-stage-status");
const restartPasswordButton = document.getElementById(
"restart-password-button",
);
const modalPatternVisual = document.getElementById("modal-pattern-visual");
const patternModalTitle = document.getElementById("pattern-modal-title");
const patternModalDescription = document.getElementById(
"pattern-modal-description",
);
const patternModalTip = document.getElementById("pattern-modal-tip-text");
const visualCanvas = document.querySelector(".visual-canvas");
const interactivePath = document.getElementById("interactive-path");
const draggablePoints = [
...document.querySelectorAll(".visual-point[data-point]"),
];
const visualPointPositions = {
1: { x: 13, y: 68 },
2: { x: 31, y: 28 },
3: { x: 54, y: 48 },
4: { x: 85, y: 17 },
5: { x: 79, y: 88 },
};
const patternInformation = {
cluster: {
es: {
title: "Patrón agrupado",
description:
"Los cinco puntos se encuentran muy cerca unos de otros. Esto reduce el espacio de búsqueda y puede hacer que la contraseña sea más predecible.",
tip: "Distribuye los puntos por diferentes zonas de la imagen.",
},
en: {
title: "Clustered pattern",
description:
"All five points are very close together. This reduces the search space and can make the password easier to predict.",
tip: "Spread the points across different areas of the image.",
},
},
line: {
es: {
title: "Patrón Line / Diag",
description:
"Los puntos siguen aproximadamente una línea recta o diagonal. Estas estructuras presentan una organización geométrica que puede facilitar su predicción.",
tip: "Evita colocar los cinco puntos siguiendo una misma dirección.",
},
en: {
title: "Line / Diag pattern",
description:
"The points follow a straight or diagonal line roughly. This geometric structure can make the selection easier to anticipate.",
tip: "Avoid placing all five points along the same direction.",
},
},
regular: {
es: {
title: "Patrón regular",
description:
"Los puntos mantienen separaciones o posiciones demasiado uniformes. La regularidad puede hacer que la selección sea más fácil de anticipar.",
tip: "Combina distancias y posiciones diferentes.",
},
en: {
title: "Regular pattern",
description:
"The points keep separations or positions that are too uniform. This regularity can make the pattern easier to anticipate.",
tip: "Combine different distances and positions.",
},
},
angular: {
es: {
title: "Patrón angular",
description:
"Los puntos forman una estructura geométrica muy ordenada, por ejemplo siguiendo direcciones o ángulos similares.",
tip: "Evita construir figuras geométricas demasiado evidentes.",
},
en: {
title: "Angular pattern",
description:
"The points form a very ordered geometric structure, such as repeated directions or similar angles.",
tip: "Avoid building geometric figures that are too obvious.",
},
},
};
let mode = "register";
let toleranceMode = "adaptive";
let pending = false;
let analysisResult = null;
let analysisKey = "";
let registrationId = null;
let consecutiveSuccesses = 0;
let lastConfirmation = null;
let registrationCancellation = null;

function selectedToleranceRadius() {
return Number(toleranceRadiusInput.value);
}
function updateToleranceControls() {
const isRegistrationSetup = mode === "register" && !registrationId;
toleranceControls.hidden = !isRegistrationSetup;
manualToleranceControls.hidden = toleranceMode !== "manual";
toleranceModeInputs.forEach((input) => {
input.checked = input.value === toleranceMode;
input.disabled = pending || !isRegistrationSetup;
});
toleranceRadiusInput.disabled = pending || !isRegistrationSetup;
toleranceRadiusValue.textContent = `${selectedToleranceRadius()} px`;
}
function dispatchAuthenticationModeChanged(repeating) {
document.dispatchEvent(
new CustomEvent("authentication-mode-changed", {
detail: {
mode,
repeating,
toleranceMode,
toleranceRadius: selectedToleranceRadius(),
},
}),
);
}

function updateUIForStep(resetSelection = true) {
const title = document.querySelector('[data-i18n="createSequence"]');
const count = document.getElementById("point-count");
restartPasswordButton.hidden = !registrationId;
const isRepeatingPassword = mode === "register" && Boolean(registrationId);
passwordStageStatus.hidden = !registrationId;
updateToleranceControls();
dispatchAuthenticationModeChanged(isRepeatingPassword);

    analysisMethodSelector.hidden = mode !== "register" || isRepeatingPassword;
    analyzeButton.hidden = mode !== "register" || isRepeatingPassword;

    if (isRepeatingPassword) {
      analysisFeedback.hidden = true;
    }

    // El análisis solo se muestra antes de iniciar las repeticiones.
    const repeatingPassword = Boolean(registrationId);

    analysisMethodSelector.hidden = mode !== "register" || repeatingPassword;

    analyzeButton.hidden = mode !== "register" || repeatingPassword;

    analysisFeedback.hidden =
      mode !== "register" || repeatingPassword || !analysisResult;
    if (!registrationId) {
      title.textContent =
        window.PasspointsCurrentLanguage === "es"
          ? "Crea tu secuencia"
          : "Create your sequence";
      selectionHint.textContent = t("selectionHint");
    } else {
      const repetition = Math.max(1, consecutiveSuccesses);
      title.textContent =
        window.PasspointsCurrentLanguage === "es"
          ? `Confirma tu secuencia (${repetition}/3)`
          : `Confirm your sequence (${repetition}/3)`;
      selectionHint.textContent =
        window.PasspointsCurrentLanguage === "es"
          ? "Repite los mismos cinco puntos. Un error reinicia la racha."
          : "Repeat the same five points. A mistake resets the streak.";
    }
    if (resetSelection) {
      count.textContent = "0/5";
      document.dispatchEvent(new CustomEvent("reset-points"));
    }

}
function resetRegistrationProgress() {
const previousRegistrationId = registrationId;
registrationId = null;
consecutiveSuccesses = 0;
lastConfirmation = null;
usernameInput.readOnly = false;
emailInput.readOnly = false;
updateUIForStep();
if (previousRegistrationId) {
registrationCancellation = cancelRegistration(previousRegistrationId)
.catch((error) => {
console.error("Could not cancel the pending registration:", error);
showRequestError(
error,
window.PasspointsCurrentLanguage === "es"
? "No se pudo reiniciar el registro. Inténtalo de nuevo."
: "The registration could not be reset. Please try again.",
);
})
.finally(() => {
registrationCancellation = null;
updateButtons();
});
updateButtons();
}
}

let loginImagesReady = true;
let loginImageRequestId = 0;
let loginImageTimer = null;
let restoringProgress = false;

function hideRequestFeedback() {
requestFeedback.hidden = true;
requestFeedback.textContent = "";
}
function persistAuthProgress() {
if (restoringProgress) return;
const progress = {
version: 4,
mode,
toleranceMode,
toleranceRadius: selectedToleranceRadius(),
username: usernameInput.value,
email: emailInput.value,
imageId: getImageData().id,
imageOptionIds: getImageOptionIds(),
points: getSelectedPointFractions(),
methods: selectedAnalysisMethods(),
analysisResult,
registrationId,
consecutiveSuccesses,
};
try {
sessionStorage.setItem(AUTH_PROGRESS_KEY, JSON.stringify(progress));
} catch (error) {
console.error("Could not preserve the authentication form state:", error);
}
}
async function restoreAuthProgress() {
const saved = sessionStorage.getItem(AUTH_PROGRESS_KEY);
if (!saved) return;
let progress;
try {
progress = JSON.parse(saved);
} catch (error) {
console.error("Saved authentication form state is invalid:", error);
sessionStorage.removeItem(AUTH_PROGRESS_KEY);
return;
}
if (!progress || ![1, 2, 3, 4].includes(progress.version)) {
sessionStorage.removeItem(AUTH_PROGRESS_KEY);
return;
}

    restoringProgress = true;
    try {
      usernameInput.value =
        typeof progress.username === "string" ? progress.username : "";
      emailInput.value =
        typeof progress.email === "string" ? progress.email : "";
      if (Array.isArray(progress.methods)) {
        analysisMethodInputs.forEach((input) => {
          input.checked = progress.methods.includes(input.value);
        });
      }

      toleranceMode =
        progress.toleranceMode === "manual" ? "manual" : "adaptive";
      if (
        Number.isInteger(progress.toleranceRadius) &&
        progress.toleranceRadius >= 5 &&
        progress.toleranceRadius <= 30
      ) {
        toleranceRadiusInput.value = String(progress.toleranceRadius);
      }

      const restoredMode = progress.mode === "login" ? "login" : "register";
      setMode(restoredMode);
      const catalogIds = new Set(getImageCatalogIds());
      const expectedOptionCount = restoredMode === "login" ? 3 : 5;
      const optionsAreValid =
        Array.isArray(progress.imageOptionIds) &&
        progress.imageOptionIds.length === expectedOptionCount &&
        new Set(progress.imageOptionIds).size === expectedOptionCount &&
        progress.imageOptionIds.every((id) => catalogIds.has(id));
      if (optionsAreValid) {
        clearTimeout(loginImageTimer);
        loginImageRequestId += 1;
        if (restoredMode === "login") {
          setLoginImageOptions(progress.imageOptionIds);
          loginImagesReady = true;
        } else {
          setRegistrationImageOptions(progress.imageOptionIds);
        }
      }

      const selectedImage =
        typeof progress.imageId === "string" &&
        optionsAreValid &&
        progress.imageOptionIds.includes(progress.imageId)
          ? getCatalogImage(progress.imageId)
          : null;
      if (selectedImage) {
        await selectImage(selectedImage);
        if (Array.isArray(progress.points)) {
          setSelectedPointFractions(progress.points);
        }
      }
      if (
        restoredMode === "register" &&
        selectedImage &&
        typeof progress.registrationId === "string" &&
        Number.isInteger(progress.consecutiveSuccesses) &&
        progress.consecutiveSuccesses >= 0 &&
        progress.consecutiveSuccesses < 3
      ) {
        registrationId = progress.registrationId;
        consecutiveSuccesses = progress.consecutiveSuccesses;
        usernameInput.readOnly = true;
        emailInput.readOnly = true;
        updateUIForStep();
        if (Array.isArray(progress.points)) {
          setSelectedPointFractions(progress.points);
        }
      } else if (
        typeof progress.registrationId === "string" &&
        !selectedImage
      ) {
        cancelRegistration(progress.registrationId).catch((error) => {
          console.error("Could not cancel the restored registration:", error);
        });
      }

      if (
        progress.analysisResult &&
        typeof progress.analysisResult.security?.is_weak === "boolean"
      ) {
        analysisResult = progress.analysisResult;
        analysisKey = selectionKey();
        analysisFeedback.hidden =
          mode !== "register" || Boolean(registrationId);
        renderAnalysisFeedback(analysisResult.security);
      }
    } catch (error) {
      console.error("Could not restore the authentication form state:", error);
      sessionStorage.removeItem(AUTH_PROGRESS_KEY);
      showRequestError(
        error,
        window.PasspointsCurrentLanguage === "es"
          ? "No se pudo restaurar el formulario. Vuelve a seleccionar la imagen y los puntos."
          : "The form could not be restored. Select the image and points again.",
      );
    } finally {
      restoringProgress = false;
      updateButtons();
      persistAuthProgress();
    }

}
function selectionKey() {
return JSON.stringify({
image: getImageData().id,
username: usernameInput.value.trim().toLowerCase(),
points: getSelectedPoints(),
});
}
function selectedAnalysisMethods() {
return analysisMethodInputs
.filter((input) => input.checked)
.map((input) => input.value);
}
function updateButtons() {
const image = getImageData();
const selectedMethods = selectedAnalysisMethods();
const spacingReady =
mode !== "register" ||
typeof window.hasValidPointSpacing !== "function" ||
window.hasValidPointSpacing();
const ready = Boolean(image.id && hasFiveSelectedPoints() && spacingReady);
const loginReady = Boolean(
emailInput.validity.valid && emailInput.value.trim().length >= 5 && ready,
);
const methodsReady = selectedMethods.length > 0;
registerTab.disabled = pending;
loginTab.disabled = pending;
analyzeButton.disabled =
pending ||
mode !== "register" ||
Boolean(registrationId) ||
!ready ||
!methodsReady;
submitButton.disabled =
pending ||
!ready ||
(mode === "login" && (!loginImagesReady || !loginReady)) ||
registrationCancellation !== null;
submitLabel.textContent =
mode !== "register"
? t("signIn")
: pending
? t("creatingAccount")
: registrationId
? t("repeatPassword")
: t("savePassword");
}
function setMode(nextMode) {
if (pending) return;
const modeChanged = mode !== nextMode;
if (modeChanged && mode === "register" && registrationId) {
resetRegistrationProgress();
}
mode = nextMode;
const registering = mode === "register";
updateToleranceControls();
dispatchAuthenticationModeChanged(Boolean(registrationId));
if (modeChanged) {
clearTimeout(loginImageTimer);
loginImageRequestId += 1;
loginImagesReady = registering;
setImageSelectionMode(mode);
if (!registering) refreshLoginImageOptions();
}
registerTab.classList.toggle("is-active", registering);
loginTab.classList.toggle("is-active", !registering);
registerTab.setAttribute("aria-selected", String(registering));
loginTab.setAttribute("aria-selected", String(!registering));
usernameField.hidden = !registering;
usernameInput.required = registering;
document.getElementById("view-title").textContent = registering
? t("authViewTitle")
: t("authViewTitleLogin");
weakPatterns.hidden = !registering;
analysisMethodSelector.hidden = !registering || Boolean(registrationId);
analyzeButton.hidden = !registering || Boolean(registrationId);
analysisFeedback.hidden = true;
hideRequestFeedback();
updateButtons();
}
function refreshLoginImageOptions() {
if (mode !== "login") return;
clearTimeout(loginImageTimer);
const requestId = ++loginImageRequestId;
const email = emailInput.value.trim().toLowerCase();
loginImagesReady = false;
setImageSelectionMode("login");
hideRequestFeedback();
updateButtons();
if (!emailInput.validity.valid || email.length < 5) return;

    loginImageTimer = setTimeout(async () => {
      try {
        const response = await getLoginImageOptions(
          email,
          getImageCatalogIds(),
        );
        if (
          requestId !== loginImageRequestId ||
          mode !== "login" ||
          email !== emailInput.value.trim().toLowerCase()
        )
          return;
        setLoginImageOptions(response.image_ids);
        loginImagesReady = true;
      } catch (error) {
        if (requestId !== loginImageRequestId || mode !== "login") return;
        showRequestError(
          error,
          window.PasspointsCurrentLanguage === "es"
            ? "No se pudieron cargar las imágenes de acceso."
            : "The login images could not be loaded.",
        );
      } finally {
        if (requestId === loginImageRequestId) updateButtons();
      }
    }, 250);

}
function invalidateAnalysis() {
analysisResult = null;
analysisKey = "";
analysisFeedback.hidden = true;
hideRequestFeedback();
updateButtons();
}
function setPending(value, action) {
pending = value;
updateToleranceControls();
setPointSelectionLocked(value);
setImageSelectionLocked(value);
analyzeSpinner.hidden = !(value && action === "analysis");
submitSpinner.hidden = !(value && action === "submit");
analyzeLabel.textContent =
value && action === "analysis"
? t("analyzingSelection")
: t("analyzeSelection");
submitLabel.textContent =
value && action === "submit" && mode === "login"
? t("authenticating")
: mode === "login"
? t("signIn")
: value && action === "submit"
? t("creatingAccount")
: registrationId
? t("repeatPassword")
: t("savePassword");
updateButtons();
}
function showRequestError(error, fallback) {
requestFeedback.hidden = false;
const isSpanish = window.PasspointsCurrentLanguage === "es";
if (!(error instanceof ApiError)) {
console.error("Unexpected Passpoints frontend error:", error);
requestFeedback.textContent = fallback;
} else if (error.status === 0)
requestFeedback.textContent = isSpanish
? "No se pudo conectar con el servicio. Inténtalo nuevamente."
: "The service could not be reached. Please try again.";
else if (mode === "login" && error.status === 401)
requestFeedback.textContent = isSpanish
? "No se pudo autenticar. Verifica la imagen y los puntos seleccionados."
: "Authentication failed. Check the image and the selected points.";
else if (
mode === "register" &&
error.status === 422 &&
String(error.message).includes("repeated consistently")
)
requestFeedback.textContent = isSpanish
? "La contraseña debe repetirse de forma consistente. Inténtalo de nuevo."
: "The password must be repeated consistently. Please try again.";
else if (mode === "register" && error.status === 409)
requestFeedback.textContent = isSpanish
? "Ese nombre o correo ya está asociado a una cuenta."
: "That username or email is already linked to an account.";
else if (error.status === 503)
requestFeedback.textContent = isSpanish
? "El servicio de autenticación no está configurado. Reinicia la API con DATABASE_URL y AUTH_TOKEN_SECRET definidos."
: "The authentication service is not configured. Restart the API with DATABASE_URL and AUTH_TOKEN_SECRET defined.";
else if (
mode === "register" &&
error.status === 422 &&
/weak|déb|pattern/i.test(String(error.message))
)
requestFeedback.textContent = isSpanish
? "Esta selección presenta un patrón débil. Prueba con otros puntos."
: "This selection shows a weak pattern. Please try different points.";
else requestFeedback.textContent = fallback;
}
async function runRegistrationAnalysis() {
if (mode !== "register" || !hasFiveSelectedPoints()) return;
hideRequestFeedback();
setPending(true, "analysis");
analysisFeedback.hidden = false;
analysisFeedback.className = "feedback is-pending";
analysisFeedback.textContent =
window.PasspointsCurrentLanguage === "es"
? "Analizando tu selección…"
: "Analyzing your selection…";
try {
const result = await analyzeSelection(
getImageData(),
getSelectedPoints(),
selectedAnalysisMethods(),
);
analysisResult = result;
analysisKey = selectionKey();
renderAnalysisFeedback(result.security);
} catch (error) {
analysisResult = null;
analysisKey = "";
showRequestError(
error,
"No se pudo analizar la selección. Comprueba la conexión e inténtalo de nuevo.",
);
} finally {
setPending(false);
}
}
function renderAnalysisFeedback(security) {
const isSpanish = window.PasspointsCurrentLanguage === "es";
analysisFeedback.hidden = false;
analysisFeedback.replaceChildren();
if (!security.is_weak) {
analysisFeedback.className = "feedback feedback-analysis is-success";
analysisFeedback.textContent = isSpanish
? "No se detectaron patrones débiles. Ya puedes guardar la contraseña."
: "No weak patterns were detected. You can save your password.";
return;
}

    analysisFeedback.className = "feedback feedback-analysis is-warning";
    const details = Array.isArray(security.pattern_details)
      ? security.pattern_details
      : [];
    const patterns = details.length
      ? details
      : (security.patterns ?? []).map((pattern) => ({
          pattern_id: pattern,
          methods: [],
        }));
    const summary = document.createElement("p");
    summary.className = "analysis-feedback-summary";
    summary.textContent = isSpanish
      ? `El análisis detectó ${patterns.length} patrón${patterns.length === 1 ? "" : "es"} débil${patterns.length === 1 ? "" : "es"}. Puede hacer que la secuencia sea más predecible:`
      : `The analysis detected ${patterns.length} weak pattern${patterns.length === 1 ? "" : "s"}. This may make the sequence easier to predict:`;
    analysisFeedback.appendChild(summary);

    const list = document.createElement("ul");
    list.className = "analysis-pattern-list";
    const patternCopy = {
      clustered: {
        title: isSpanish ? "Puntos agrupados" : "Clustered points",
        reason: isSpanish
          ? "Los puntos ocupan una zona pequeña de la imagen, lo que reduce las ubicaciones posibles."
          : "The points occupy a small area of the image, reducing the number of possible locations.",
        recommendation: isSpanish
          ? "Distribuye los puntos en distintas zonas de la imagen."
          : "Spread the points across different areas of the image.",
      },
      regular: {
        title: isSpanish ? "Distribución regular" : "Regular distribution",
        reason: isSpanish
          ? "Las distancias o la geometría entre puntos son demasiado uniformes y pueden anticiparse."
          : "The spacing or geometry between points is too uniform and may be anticipated.",
        recommendation: isSpanish
          ? "Varía las distancias y evita formar una disposición demasiado uniforme."
          : "Vary the spacing and avoid an overly uniform arrangement.",
      },
      linear: {
        title: isSpanish ? "Puntos alineados" : "Aligned points",
        reason: isSpanish
          ? "Los puntos siguen una línea fácil de reconocer y reproducir."
          : "The points follow a line that is easy to recognize and reproduce.",
        recommendation: isSpanish
          ? "Rompe la alineación colocando algunos puntos fuera de esa línea."
          : "Break the alignment by moving some points away from the line.",
      },
      diagonal: {
        title: isSpanish ? "Alineación diagonal" : "Diagonal alignment",
        reason: isSpanish
          ? "Los puntos forman una diagonal reconocible que puede simplificar la predicción."
          : "The points form a recognizable diagonal that may simplify prediction.",
        recommendation: isSpanish
          ? "Cambia la dirección de algunos puntos para romper la diagonal."
          : "Change the direction of some points to break the diagonal.",
      },
      angular: {
        title: isSpanish ? "Estructura geométrica" : "Geometric structure",
        reason: isSpanish
          ? "La disposición tiene una forma geométrica marcada que puede resultar predecible."
          : "The arrangement has a pronounced geometric shape that may be predictable.",
        recommendation: isSpanish
          ? "Evita formas geométricas evidentes y cambia la posición de varios puntos."
          : "Avoid obvious geometric shapes and change the position of several points.",
      },
    };
    const rawPatterns = security.patterns ?? [];
    patterns.forEach((detail, index) => {
      const patternId = normalizePatternId(detail.pattern_id);
      const copy = patternCopy[patternId];
      const item = document.createElement("li");
      const title = document.createElement("strong");
      title.textContent =
        copy?.title ?? rawPatterns[index] ?? detail.pattern_id ?? t("unknownPattern");
      item.appendChild(title);

      const reason = document.createElement("p");
      reason.textContent =
        copy?.reason ??
        security.explanation ??
        (isSpanish
          ? "La API detectó una característica que puede hacer la selección más predecible."
          : "The API detected a feature that may make the selection easier to predict.");
      item.appendChild(reason);

      const recommendation = document.createElement("p");
      recommendation.className = "analysis-pattern-recommendation";
      recommendation.textContent =
        copy?.recommendation ??
        (isSpanish
          ? "Prueba otra distribución de puntos."
          : "Try a different point arrangement.");
      item.appendChild(recommendation);

      const methods = Array.isArray(detail.methods) ? detail.methods : [];
      if (methods.length) {
        const source = document.createElement("small");
        source.textContent = `${t("detectedBy")}: ${methods
          .map((method) =>
            method === "delaunay_statistical"
              ? t("delaunayMethodLabel")
              : method === "mean_distance_convex_hull"
                ? t("distanceHullMethodLabel")
                : method,
          )
          .join(", ")}`;
        item.appendChild(source);
      }
      list.appendChild(item);
    });
    analysisFeedback.appendChild(list);

}

function normalizePatternId(pattern) {
const normalized = String(pattern ?? "").trim().toLowerCase();
if (["clustered", "agrupado", "patrón agrupado", "clustered pattern"].includes(normalized))
return "clustered";
if (["regular", "patrón regular", "regular pattern"].includes(normalized))
return "regular";
if (["linear", "patrón line", "line pattern"].includes(normalized))
return "linear";
if (["diagonal", "patrón diag", "diagonal pattern"].includes(normalized))
return "diagonal";
if (["angular", "patrón angular", "angular pattern"].includes(normalized))
return "angular";
return "unknown";
}
async function submitAuth(event) {
event.preventDefault();
if (pending || submitButton.disabled) return;

    if (mode === "register" && !registrationId) {
      const isSpanish = window.PasspointsCurrentLanguage === "es";
      const missingFields = [];
      const username = usernameInput.value.trim();
      const email = emailInput.value.trim();
      const emailError = validateEmailAddress(email);
      if (!username)
        missingFields.push(isSpanish ? "nombre de usuario" : "username");
      else if (!/^[a-z0-9_.-]{3,100}$/i.test(username))
        missingFields.push(
          isSpanish ? "nombre de usuario válido" : "a valid username",
        );
      if (emailError === "emailRequired")
        missingFields.push(isSpanish ? "correo electrónico" : "email");
      else if (emailError)
        missingFields.push(
          isSpanish ? "correo electrónico válido" : "a valid email",
        );
      if (!getImageData().id)
        missingFields.push(isSpanish ? "imagen" : "image");
      if (!hasFiveSelectedPoints())
        missingFields.push(
          isSpanish
            ? "contraseña gráfica de cinco puntos"
            : "five-point graphical password",
        );
      if (missingFields.length) {
        requestFeedback.hidden = false;
        requestFeedback.textContent = isSpanish
          ? `Completa o corrige estos campos: ${missingFields.join(", ")}.`
          : `Complete or correct these fields: ${missingFields.join(", ")}.`;
        return;
      }
    }

    const points = getSelectedPoints();
    if (points.length !== 5) return;

    hideRequestFeedback();
    setPending(true, "submit");
    try {
      const image = getImageData();

      let result;
      if (mode === "register") {
        if (!registrationId) {
          const progress = await registerAccount(
            usernameInput.value.trim(),
            emailInput.value.trim(),
            image,
            points,
            null,
            3,
            toleranceMode,
            toleranceMode === "manual" ? selectedToleranceRadius() : null,
          );
          registrationId = progress.registration_id;
          consecutiveSuccesses = progress.consecutive_successes;
          usernameInput.readOnly = true;
          emailInput.readOnly = true;
          updateUIForStep();
          persistAuthProgress();
          showConfirmationFeedback(true, consecutiveSuccesses);
          return;
        }

        result = await registerRepetition(registrationId, points);
        consecutiveSuccesses = result.consecutive_successes;
        if (!result.completed) {
          updateUIForStep();
          persistAuthProgress();
          showConfirmationFeedback(
            result.attempt_correct,
            consecutiveSuccesses,
          );
          return;
        }
      } else {
        result = await authenticate(emailInput.value.trim(), image, points);
      }

      sessionStorage.setItem("passpoints_access_token", result.access_token);
      sessionStorage.removeItem(AUTH_PROGRESS_KEY);
      registrationId = null;
      consecutiveSuccesses = 0;
      usernameInput.readOnly = false;
      emailInput.readOnly = false;
      onAuthenticated({
        user: result.user,
        image,
        fractions: getSelectedPointFractions(),
        security:
          mode === "register" ? (analysisResult?.security ?? null) : null,
        registered: mode === "register",
      });
    } catch (error) {
      showRequestError(
        error,
        mode === "login"
          ? "No se pudo autenticar. Verifica la imagen y los puntos seleccionados."
          : "No se pudo completar el registro. Inténtalo nuevamente.",
      );
    } finally {
      setPending(false);
    }

}
function createModalPattern(pattern) {
const positions = {
cluster: [
[48, 43],
[52, 48],
[46, 54],
[55, 40],
[50, 58],
],
line: [
[20, 75],
[35, 60],
[50, 45],
[65, 30],
[80, 17],
],
regular: [
[25, 25],
[75, 25],
[50, 50],
[25, 75],
[75, 75],
],
angular: [
[20, 70],
[35, 45],
[50, 70],
[65, 45],
[80, 70],
],
};
modalPatternVisual.replaceChildren();
positions[pattern].forEach(([left, top]) => {
const point = document.createElement("span");
point.className = "modal-pattern-point";
point.style.left = `${left}%`;
point.style.top = `${top}%`;
modalPatternVisual.appendChild(point);
});
}
function openPatternModal(pattern) {
const data =
patternInformation[pattern]?.[window.PasspointsCurrentLanguage || "es"];
if (!data) return;
patternModalTitle.textContent = data.title;
patternModalDescription.textContent = data.description;
patternModalTip.textContent = data.tip;
createModalPattern(pattern);
patternModal.classList.add("is-open");
patternModal.setAttribute("aria-hidden", "false");
document.body.style.overflow = "hidden";
patternModalClose.focus();
}
function closePatternModal() {
patternModal.classList.remove("is-open");
patternModal.setAttribute("aria-hidden", "true");
document.body.style.overflow = "";
}

function showConfirmationFeedback(attemptCorrect, successes) {
lastConfirmation = { attemptCorrect };
const remaining = attemptCorrect ? 3 - successes : 3;
const message =
toleranceMode === "manual"
? attemptCorrect
? t("passwordConfirmationManualProgress", { n: remaining })
: t("passwordConfirmationManualRetry", { n: remaining })
: attemptCorrect
? remaining === 2
? t("passwordConfirmationAdaptiveStart")
: t("passwordConfirmationAdaptiveProgress", { n: remaining })
: t("passwordConfirmationAdaptiveRetry", { n: remaining });
passwordStageStatus.textContent = message;
passwordStageStatus.hidden = false;
}
registerTab.addEventListener("click", () => setMode("register"));
loginTab.addEventListener("click", () => setMode("login"));
window.refreshLanguageUI = function refreshLanguageUI() {
registerTab.textContent = t("registerTab");
loginTab.textContent = t("loginTab");
if (window.currentUserState) {
if (typeof window.renderHome === "function") {
window.renderHome(window.currentUserState);
}
if (typeof window.updateAccountUser === "function") {
window.updateAccountUser(window.currentUserState.user);
}
}
if (mode === "register") {
document.getElementById("view-title").textContent = t("authViewTitle");
updateUIForStep(false);
} else {
document.getElementById("view-title").textContent =
t("authViewTitleLogin");
}
updateButtons();
setMode(mode);
if (analysisResult?.security && mode === "register" && !registrationId) {
renderAnalysisFeedback(analysisResult.security);
}
if (registrationId && lastConfirmation) {
showConfirmationFeedback(
lastConfirmation.attemptCorrect,
consecutiveSuccesses,
);
}
};
usernameInput.addEventListener("input", () => {
persistAuthProgress();
updateButtons();
});
emailInput.addEventListener("input", () => {
if (mode === "login") refreshLoginImageOptions();
persistAuthProgress();
updateButtons();
});
toleranceModeInputs.forEach((input) => {
input.addEventListener("change", () => {
toleranceMode = input.value;
updateToleranceControls();
dispatchAuthenticationModeChanged(false);
persistAuthProgress();
updateButtons();
});
});
toleranceRadiusInput.addEventListener("input", () => {
updateToleranceControls();
dispatchAuthenticationModeChanged(false);
persistAuthProgress();
updateButtons();
});
authForm.addEventListener("submit", submitAuth);
analyzeButton.addEventListener("click", runRegistrationAnalysis);
document
.getElementById("clear-points")
.addEventListener("click", hideRequestFeedback);
restartPasswordButton.addEventListener("click", () => {
hideRequestFeedback();
resetRegistrationProgress();
});
analysisMethodInputs.forEach((input) => {
input.addEventListener("change", () => {
invalidateAnalysis();
persistAuthProgress();
updateButtons();
});
});
document.addEventListener("points-changed", () => {
if (mode === "register" && registrationId) {
if (hasFiveSelectedPoints()) hideRequestFeedback();
persistAuthProgress();
updateButtons();
return;
}
invalidateAnalysis();
persistAuthProgress();
});
document.addEventListener("image-selection-started", () => {
if (mode === "register" && registrationId) {
resetRegistrationProgress();
}
invalidateAnalysis();
persistAuthProgress();
});
document.addEventListener(
"cancel-registration-progress",
resetRegistrationProgress,
);
document.addEventListener("reset-auth-tolerance-settings", () => {
toleranceMode = "adaptive";
toleranceRadiusInput.value = "10";
updateToleranceControls();
dispatchAuthenticationModeChanged(Boolean(registrationId));
persistAuthProgress();
updateButtons();
});
document.addEventListener("image-loaded", () => {
invalidateAnalysis();
persistAuthProgress();
});
authView.addEventListener("click", (event) => {
const card = event.target.closest(".pattern-card[data-pattern]");
if (card) openPatternModal(card.dataset.pattern);
});
patternModalClose.addEventListener("click", closePatternModal);
patternModal
.querySelector(".pattern-modal-backdrop")
.addEventListener("click", closePatternModal);
document.addEventListener("keydown", (event) => {
if (event.key === "Escape" && patternModal.classList.contains("is-open"))
closePatternModal();
});
function updateVisualPoint(number, x, y) {
visualPointPositions[number] = { x, y };
const element = document.querySelector(
`.visual-point[data-point="${number}"]`,
);
element.style.left = `${x}%`;
element.style.top = `${y}%`;
const path = Object.values(visualPointPositions)
.map(
(point, index) =>
`${index ? "L" : "M"} ${(point.x / 100) * 500} ${(point.y / 100) * 500}`,
)
.join(" ");
interactivePath.setAttribute("d", path);
}
let draggingPoint = null;
draggablePoints.forEach((point) => {
point.addEventListener("pointerdown", (event) => {
draggingPoint = point;
point.classList.add("is-dragging");
point.setPointerCapture(event.pointerId);
event.preventDefault();
});
point.addEventListener("pointermove", (event) => {
if (draggingPoint !== point) return;
const rect = visualCanvas.getBoundingClientRect();
updateVisualPoint(
Number(point.dataset.point),
Math.max(
7,
Math.min(93, ((event.clientX - rect.left) / rect.width) _ 100),
),
Math.max(
8,
Math.min(92, ((event.clientY - rect.top) / rect.height) _ 100),
),
);
});
const stopDragging = () => {
point.classList.remove("is-dragging");
draggingPoint = null;
};
point.addEventListener("pointerup", stopDragging);
point.addEventListener("pointercancel", stopDragging);
});
Object.entries(visualPointPositions).forEach(([number, position]) =>
updateVisualPoint(Number(number), position.x, position.y),
);
setMode("register");
return restoreAuthProgress;
}

function resetAuth() {
document.dispatchEvent(new CustomEvent("cancel-registration-progress"));
const form = document.getElementById("auth-form");
form.reset();
document.dispatchEvent(new CustomEvent("reset-auth-tolerance-settings"));
document.getElementById("clear-points").click();
document.getElementById("register-tab").click();
document.getElementById("request-feedback").hidden = true;
}

================================================
FILE: frontend/js/home.js
================================================
function initializeHome() {
document
.getElementById("security-details-button")
.addEventListener("click", () => {
document
.querySelector(".account-security")
.scrollIntoView({ behavior: "smooth", block: "center" });
});
}

const SVG_NAMESPACE = "http://www.w3.org/2000/svg";

function svgElement(name, attributes = {}) {
const element = document.createElementNS(SVG_NAMESPACE, name);
Object.entries(attributes).forEach(([key, value]) => {
element.setAttribute(key, String(value));
});
return element;
}

function renderRepetitionChart(history, isSpanish) {
const chart = document.getElementById("repetition-chart");
const title = isSpanish
? "Intentos y racha consecutiva"
: "Attempts and consecutive streak";
const description = isSpanish
? "Cada punto muestra la racha consecutiva después de un intento. Los puntos verdes son aciertos y los rojos son fallos. La línea superior marca la meta de tres."
: "Each point shows the consecutive streak after an attempt. Green points are correct and red points are failures. The top line marks the goal of three.";
chart.replaceChildren();
chart.append(
svgElement("title", { id: "repetition-chart-title" }),
svgElement("desc", { id: "repetition-chart-description" }),
);
chart.querySelector("#repetition-chart-title").textContent = title;
chart.querySelector("#repetition-chart-description").textContent =
description;

const attempts = history.attempts;
const width = Math.max(640, 112 + Math.max(attempts.length - 1, 0) _ 54);
const top = 28;
const bottom = 205;
const left = 54;
const right = width - 24;
const xPosition = (index) =>
attempts.length < 2
? left
: left + (index / (attempts.length - 1)) _ (right - left);
const yPosition = (streak) => bottom - (streak / 3) \* (bottom - top);

chart.setAttribute("viewBox", `0 0 ${width} 260`);
[0, 1, 2, 3].forEach((streak) => {
const y = yPosition(streak);
chart.appendChild(
svgElement("line", {
x1: left,
x2: right,
y1: y,
y2: y,
class: streak === 3 ? "chart-goal-line" : "chart-grid-line",
}),
);
const label = svgElement("text", {
x: left - 18,
y: y + 4,
class: "chart-axis-label",
"text-anchor": "end",
});
label.textContent = String(streak);
chart.appendChild(label);
});

chart.append(
svgElement("line", {
x1: left,
x2: left,
y1: top,
y2: bottom,
class: "chart-axis-line",
}),
svgElement("line", {
x1: left,
x2: right,
y1: bottom,
y2: bottom,
class: "chart-axis-line",
}),
);

if (attempts.length > 1) {
const path = svgElement("polyline", {
points: attempts
.map(
(attempt, index) =>
`${xPosition(index)},${yPosition(attempt.consecutive_successes)}`,
)
.join(" "),
class: "chart-streak-line",
});
chart.appendChild(path);
}

const labelStep = Math.max(1, Math.ceil(attempts.length / 8));
attempts.forEach((attempt, index) => {
const x = xPosition(index);
const y = yPosition(attempt.consecutive_successes);
const point = svgElement("circle", {
cx: x,
cy: y,
r: 6,
class: attempt.is_correct ? "chart-point-correct" : "chart-point-failure",
});
const tooltip = svgElement("title");
tooltip.textContent = isSpanish
? `Intento ${attempt.attempt_number}: ${attempt.is_correct ? "acierto" : "fallo"}, racha ${attempt.consecutive_successes}`
: `Attempt ${attempt.attempt_number}: ${attempt.is_correct ? "correct" : "failure"}, streak ${attempt.consecutive_successes}`;
point.appendChild(tooltip);
chart.appendChild(point);
if (index % labelStep === 0 || index === attempts.length - 1) {
const label = svgElement("text", {
x,
y: bottom + 20,
class: "chart-axis-label",
"text-anchor": "middle",
});
label.textContent = String(attempt.attempt_number);
chart.appendChild(label);
}
});

const xTitle = svgElement("text", {
x: (left + right) / 2,
y: 250,
class: "chart-axis-title",
"text-anchor": "middle",
});
xTitle.textContent = isSpanish ? "Intento" : "Attempt";
chart.appendChild(xTitle);
const yTitle = svgElement("text", {
x: 16,
y: (top + bottom) / 2,
class: "chart-axis-title",
"text-anchor": "middle",
transform: `rotate(-90 16 ${(top + bottom) / 2})`,
});
yTitle.textContent = isSpanish ? "Racha" : "Streak";
chart.appendChild(yTitle);
}

window.renderHome = function renderHome(state) {
document.getElementById("home-image-name").textContent = state.image.name;
document.getElementById("home-image").src = state.image.src;
const pointsLayer = document.getElementById("home-image-points");
const sequence = document.getElementById("home-sequence");
pointsLayer.replaceChildren();
sequence.replaceChildren();
state.fractions.forEach((point, index) => {
const marker = document.createElement("span");
marker.className = "home-point-marker";
marker.textContent = String(index + 1);
marker.style.left = `${point.x * 100}%`;
marker.style.top = `${point.y * 100}%`;
pointsLayer.appendChild(marker);
const item = document.createElement("span");
item.className = "sequence-point";
item.textContent = String(index + 1);
sequence.appendChild(item);
});
const userName = state.user.username;
const isSpanish = (window.PasspointsCurrentLanguage || "es") === "es";
document.getElementById("credential-description").textContent =
state.registered
? isSpanish
? `Cuenta creada para ${userName}.`
: `Account created for ${userName}.`
: isSpanish
? `Hola, ${userName}. Tu imagen y secuencia se verificaron correctamente.`
: `Hello, ${userName}. Your image and sequence were verified successfully.`;

const status = document.getElementById("repetition-history-status");
const results = document.getElementById("repetition-results");
const history = state.repetitionHistory;
if (!history) {
status.hidden = false;
status.textContent = window.PasspointsCurrentLanguage === "es"
? "Cargando historial de repeticiones…"
: "Loading repetition history…";
results.hidden = true;
return;
}
if (!history.has_history) {
status.hidden = false;
status.textContent = window.PasspointsCurrentLanguage === "es"
? "No hay historial detallado para este usuario. Los intentos anteriores a este registro no se conservaron."
: "There is no detailed history for this user. Attempts from before this registration were not retained.";
results.hidden = true;
return;
}

status.hidden = true;
results.hidden = false;
const goalUnavailable =
window.PasspointsCurrentLanguage === "es" ? "No alcanzada" : "Not reached";
document.getElementById("repetition-total").textContent = String(
history.total_attempts,
);
document.getElementById("repetition-failures").textContent = String(
history.failures,
);
document.getElementById("repetition-goal").textContent =
history.attempts_to_goal === null
? goalUnavailable
: String(history.attempts_to_goal);
renderRepetitionChart(history, window.PasspointsCurrentLanguage === "es");

const conclusion = document.getElementById("repetition-conclusion");
const failureText =
history.failures === 1
? isSpanish
? "1 fallo"
: "1 failure"
: isSpanish
? `${history.failures} fallos`
: `${history.failures} failures`;
conclusion.textContent =
history.attempts_to_goal === null
? window.PasspointsCurrentLanguage === "es"
? "El historial disponible no muestra cuándo se alcanzó la meta. Estos datos describen únicamente la repetición durante el registro y no miden la seguridad general de tu contraseña."
: "The available history does not show when the goal was reached. These data describe repetition during registration only and do not measure your password's overall security."
: window.PasspointsCurrentLanguage === "es"
? `Alcanzaste tres aciertos consecutivos en ${history.attempts_to_goal} intentos y tuviste ${failureText}. Esto describe únicamente la repetición durante el registro; no es una medida general de la seguridad de tu contraseña.`
: `You reached three consecutive correct attempts in ${history.attempts_to_goal} attempts, with ${failureText}. This describes repetition during registration only; it is not a general measure of your password's security.`;
};

window.showRepetitionHistoryError = function showRepetitionHistoryError() {
const status = document.getElementById("repetition-history-status");
status.hidden = false;
status.textContent =
window.PasspointsCurrentLanguage === "es"
? "No se pudo cargar el historial de repeticiones."
: "The repetition history could not be loaded.";
document.getElementById("repetition-results").hidden = true;
};

================================================
FILE: frontend/js/image-selector.js
================================================
const PASSPOINT_IMAGES = [
{
id: "coast-sunset",
name: "Coast at sunset",
src: "assets/images/coast.svg",
tone: "sand",
},
{
id: "botanical-garden",
name: "Botanical garden",
src: "assets/images/botanical.svg",
tone: "leaf",
},
{
id: "terracotta-house",
name: "Terracotta house",
src: "assets/images/architecture.svg",
tone: "clay",
},
{
id: "desert-palms",
name: "Desert palms",
src: "assets/images/desert.svg",
tone: "sun",
},
{
id: "island-shore",
name: "Island shore",
src: "assets/images/coastline.svg",
tone: "sea",
},
{
id: "mountain-lake",
name: "Mountain lake",
src: "assets/images/mountain-lake.svg",
tone: "sea",
},
{
id: "forest-trail",
name: "Forest trail",
src: "assets/images/forest-trail.svg",
tone: "leaf",
},
{
id: "city-night",
name: "City at night",
src: "assets/images/city-night.svg",
tone: "blue",
},
{
id: "coral-reef",
name: "Coral reef",
src: "assets/images/coral-reef.svg",
tone: "sea",
},
{
id: "snow-cabin",
name: "Snow cabin",
src: "assets/images/snow-cabin.svg",
tone: "sand",
},
{
id: "autumn-park",
name: "Autumn park",
src: "assets/images/autumn-park.svg",
tone: "clay",
},
{
id: "lavender-field",
name: "Lavender field",
src: "assets/images/lavender-field.svg",
tone: "leaf",
},
{
id: "waterfall",
name: "Waterfall",
src: "assets/images/waterfall.svg",
tone: "sea",
},
{
id: "lighthouse",
name: "Lighthouse",
src: "assets/images/lighthouse.svg",
tone: "sand",
},
{
id: "red-canyon",
name: "Red canyon",
src: "assets/images/red-canyon.svg",
tone: "clay",
},
{
id: "night-sky",
name: "Night sky",
src: "assets/images/night-sky.svg",
tone: "blue",
},
{
id: "vineyard",
name: "Vineyard",
src: "assets/images/vineyard.svg",
tone: "leaf",
},
{
id: "bamboo-grove",
name: "Bamboo grove",
src: "assets/images/bamboo-grove.svg",
tone: "leaf",
},
{
id: "harbor",
name: "Harbor",
src: "assets/images/harbor.svg",
tone: "sea",
},
{
id: "meadow",
name: "Wildflower meadow",
src: "assets/images/meadow.svg",
tone: "leaf",
},
{
id: "city-canal",
name: "City canal",
src: "assets/images/city-canal.svg",
tone: "blue",
},
];

const PASSPOINT_IMAGE_SIZE = { width: 1920, height: 1080 };

let selectedImageData = null;
let imageSelectionLocked = false;
let currentImageOptions = [];

function selectRandomImages(images, count, random = Math.random) {
const uniqueImages = [];
const seenIds = new Set();
for (const image of images) {
if (
!image ||
typeof image.id !== "string" ||
!image.id ||
seenIds.has(image.id)
)
continue;
seenIds.add(image.id);
uniqueImages.push(image);
}
if (!Number.isInteger(count) || count < 0 || uniqueImages.length < count)
throw new RangeError(
`Cannot choose ${count} images from a catalog of ${uniqueImages.length}.`,
);

for (let index = uniqueImages.length - 1; index > 0; index -= 1) {
const swapIndex = Math.floor(random() \* (index + 1));
[uniqueImages[index], uniqueImages[swapIndex]] = [
uniqueImages[swapIndex],
uniqueImages[index],
];
}
return uniqueImages.slice(0, count);
}

function initializeImageSelector() {
const imageOptions = document.getElementById("image-options");
const refreshImagesButton = document.getElementById("refresh-images");
const selectedImage = document.getElementById("selected-image");
const imageFrame = document.getElementById("image-frame");
const imageStage = document.getElementById("image-stage");
const stageEmpty = document.getElementById("stage-empty");
const imageStatus = document.getElementById("image-status");
const sequenceSection = document.getElementById("sequence-section");

function renderImageOptions() {
imageOptions.replaceChildren();
currentImageOptions.forEach((image) => {
const button = document.createElement("button");
button.type = "button";
button.className = "image-option";
button.dataset.imageId = image.id;
button.setAttribute("aria-pressed", "false");
button.setAttribute("aria-label", `Choose ${image.name}`);
button.disabled = imageSelectionLocked;

      const thumbnail = document.createElement("img");
      thumbnail.src = image.src;
      thumbnail.alt = "";
      thumbnail.loading = "lazy";

      const label = document.createElement("span");
      label.textContent = image.name;
      button.append(thumbnail, label);
      button.addEventListener("click", () => {
        selectImage(image)
          .then((selectedImageData) => {
            if (selectedImageData) {
              sequenceSection.scrollIntoView({
                behavior: "smooth",
                block: "start",
              });
            }
          })
          .catch((error) => {
            console.error(
              "Could not load the selected Passpoints image:",
              error,
            );
          });
      });
      imageOptions.appendChild(button);
    });

}

function selectImage(image) {
if (
imageSelectionLocked ||
!currentImageOptions.some((option) => option.id === image.id)
)
return;
selectedImageData = image;
document.dispatchEvent(
new CustomEvent("image-selection-started", { detail: getImageData() }),
);
imageOptions.querySelectorAll(".image-option").forEach((button) => {
const isSelected = button.dataset.imageId === image.id;
button.classList.toggle("is-selected", isSelected);
button.setAttribute("aria-pressed", String(isSelected));
});

    return new Promise((resolve, reject) => {
      selectedImage.onload = () => {
        if (selectedImageData?.id !== image.id) {
          resolve(null);
          return;
        }
        imageFrame.hidden = false;
        stageEmpty.hidden = true;
        imageStage.classList.remove("is-empty");
        imageStatus.textContent = image.name;
        document.dispatchEvent(
          new CustomEvent("image-loaded", { detail: getImageData() }),
        );
        resolve(getImageData());
      };
      selectedImage.onerror = () => {
        if (selectedImageData?.id === image.id) {
          selectedImageData = null;
          imageFrame.hidden = true;
          stageEmpty.hidden = false;
          imageStage.classList.add("is-empty");
        }
        reject(new Error(`Could not load image ${image.id}.`));
      };
      selectedImage.src = image.src;
    });

}

function clearSelection() {
selectedImageData = null;
imageFrame.hidden = true;
stageEmpty.hidden = false;
imageStage.classList.add("is-empty");
imageStatus.textContent =
window.PasspointsCurrentLanguage === "en"
? "Not selected"
: "Sin seleccionar";
document.dispatchEvent(new CustomEvent("image-loaded", { detail: null }));
}

document.addEventListener("language-changed", () => {
imageStatus.textContent = selectedImageData
? selectedImageData.name
: window.PasspointsCurrentLanguage === "en"
? "Not selected"
: "Sin seleccionar";
});

function setImageSelectionMode(mode) {
imageOptions.dataset.mode = mode;
currentImageOptions =
mode === "register" ? selectRandomImages(PASSPOINT_IMAGES, 5) : [];
refreshImagesButton.hidden = mode !== "register";
renderImageOptions();
clearSelection();
}

function refreshRegistrationImageOptions() {
if (imageSelectionLocked || imageOptions.dataset.mode !== "register")
return;
const currentIds = new Set(currentImageOptions.map((image) => image.id));
let nextOptions = selectRandomImages(PASSPOINT*IMAGES, 5);
if (nextOptions.every((image) => currentIds.has(image.id))) {
const replacementIndex = Math.floor(Math.random() * nextOptions.length);
const replacements = PASSPOINT*IMAGES.filter(
(image) => !currentIds.has(image.id),
);
nextOptions[replacementIndex] =
replacements[Math.floor(Math.random() * replacements.length)];
}
setRegistrationImageOptions(nextOptions.map((image) => image.id));
}

function setRegistrationImageOptions(imageIds) {
if (
!Array.isArray(imageIds) ||
imageIds.length !== 5 ||
new Set(imageIds).size !== 5
)
throw new Error(
"Registration requires exactly five different image options.",
);
const imagesById = new Map(
PASSPOINT_IMAGES.map((image) => [image.id, image]),
);
const images = imageIds.map((id) => imagesById.get(id));
if (images.some((image) => !image))
throw new Error(
"Registration options contain an image missing from the catalog.",
);
currentImageOptions = images;
imageOptions.dataset.mode = "register";
renderImageOptions();
clearSelection();
}

function setLoginImageOptions(imageIds) {
if (
!Array.isArray(imageIds) ||
imageIds.length !== 3 ||
new Set(imageIds).size !== 3
)
throw new Error("Login requires exactly three different image options.");
const imagesById = new Map(
PASSPOINT_IMAGES.map((image) => [image.id, image]),
);
const images = imageIds.map((id) => imagesById.get(id));
if (images.some((image) => !image))
throw new Error(
"Login options contain an image missing from the catalog.",
);
currentImageOptions = images;
imageOptions.dataset.mode = "login";
renderImageOptions();
clearSelection();
}

function getCatalogImage(imageId) {
return PASSPOINT_IMAGES.find((image) => image.id === imageId) ?? null;
}

function setImageSelectionLocked(locked) {
imageSelectionLocked = locked;
refreshImagesButton.disabled = locked;
imageOptions.querySelectorAll(".image-option").forEach((button) => {
button.disabled = locked;
});
}

refreshImagesButton.addEventListener(
"click",
refreshRegistrationImageOptions,
);

function getImageData() {
return {
id: selectedImageData?.id ?? null,
name: selectedImageData?.name ?? "",
src: selectedImageData?.src ?? "",
width: selectedImageData ? PASSPOINT_IMAGE_SIZE.width : 0,
height: selectedImageData ? PASSPOINT_IMAGE_SIZE.height : 0,
};
}

Object.assign(window, {
getImageData,
getImageCatalogIds: () => PASSPOINT_IMAGES.map((image) => image.id),
getImageOptionIds: () => currentImageOptions.map((image) => image.id),
getCatalogImage,
setImageSelectionLocked,
setImageSelectionMode,
refreshRegistrationImageOptions,
setRegistrationImageOptions,
setLoginImageOptions,
selectImage,
});
setImageSelectionMode("register");
}

================================================
FILE: frontend/js/point-selector.js
================================================
const selectedPoints = [];
const MAX_POINTS = 5;
let pointSelectionLocked = false;
let authenticationMode = "register";
let repeatingPassword = false;
let toleranceMode = "adaptive";
let toleranceRadius = 10;

function initializePointSelector() {
const pointsLayer = document.getElementById("points-layer");
const pointCount = document.getElementById("point-count");
const clearPointsButton = document.getElementById("clear-points");
const undoPointButton = document.getElementById("undo-point");
const selectedImageElement = document.getElementById("selected-image");
const pointFeedback = document.getElementById("point-feedback");
function isTooClose(point, otherPoint) {
if (authenticationMode !== "register" || repeatingPassword) return false;
const minimumDistance =
toleranceMode === "manual" ? toleranceRadius \* 2 : 20;
return (
Math.hypot(point.x - otherPoint.x, point.y - otherPoint.y) <=
minimumDistance
);
}

function hasValidPointSpacing() {
for (let index = 0; index < selectedPoints.length; index += 1) {
for (
let otherIndex = index + 1;
otherIndex < selectedPoints.length;
otherIndex += 1
) {
if (
isTooClose(selectedPoints[index], selectedPoints[otherIndex]) ||
(selectedPoints[index].x === selectedPoints[otherIndex].x &&
selectedPoints[index].y === selectedPoints[otherIndex].y)
) {
return false;
}
}
}
return true;
}

function resetPoints() {
selectedPoints.length = 0;
renderPoints();
document.dispatchEvent(new CustomEvent("points-changed"));
}

function undoLastPoint() {
if (pointSelectionLocked || selectedPoints.length === 0) return;
selectedPoints.pop();
renderPoints();
document.dispatchEvent(new CustomEvent("points-changed"));
}

function renderPoints() {
pointsLayer.replaceChildren();
selectedPoints.forEach((point, index) => {
const marker = document.createElement("button");
marker.type = "button";
marker.className = "point-marker";
marker.textContent = String(index + 1);
marker.style.left = `${point.relativeX * 100}%`;
marker.style.top = `${point.relativeY * 100}%`;
marker.setAttribute(
"aria-label",
`Move point ${index + 1} by dragging or using the arrow keys`,
);
marker.addEventListener("pointerdown", (event) => {
if (pointSelectionLocked) return;
event.preventDefault();
marker.setPointerCapture(event.pointerId);
});
marker.addEventListener("pointermove", (event) => {
if (
pointSelectionLocked ||
!marker.hasPointerCapture(event.pointerId)
)
return;
const imageRect = selectedImageElement.getBoundingClientRect();
movePoint(
index,
(event.clientX - imageRect.left) / imageRect.width,
(event.clientY - imageRect.top) / imageRect.height,
false,
);
});
marker.addEventListener("pointerup", (event) => {
if (!marker.hasPointerCapture(event.pointerId)) return;
marker.releasePointerCapture(event.pointerId);
document.dispatchEvent(new CustomEvent("points-changed"));
});
marker.addEventListener("pointercancel", (event) => {
if (marker.hasPointerCapture(event.pointerId))
marker.releasePointerCapture(event.pointerId);
document.dispatchEvent(new CustomEvent("points-changed"));
});
marker.addEventListener("keydown", (event) => {
const offsets = {
ArrowLeft: [-0.01, 0],
ArrowRight: [0.01, 0],
ArrowUp: [0, -0.01],
ArrowDown: [0, 0.01],
};
const offset = offsets[event.key];
if (!offset || pointSelectionLocked) return;
event.preventDefault();
movePoint(
index,
point.relativeX + offset[0],
point.relativeY + offset[1],
);
});
pointsLayer.appendChild(marker);
});

    const count = selectedPoints.length;
    pointCount.textContent = `${count}/5`;
    clearPointsButton.disabled = pointSelectionLocked || count === 0;
    undoPointButton.disabled = pointSelectionLocked || count === 0;
    const language =
      window.PasspointsCurrentLanguage === "en" ? "en" : "es";
    const translations = window.PasspointsTranslations?.[language];
    pointFeedback.textContent =
      count === 5
        ? hasValidPointSpacing()
          ? translations?.pointFeedbackComplete ??
            "Sequence complete. You can analyze it."
          : translations?.pointsTooClose ??
            "The points are too close. Move them farther apart."
        : count === 0
          ? translations?.pointFeedbackWaiting ?? "No points selected yet."
            : 5 - count === 1
              ? translations?.pointFeedbackRemainingOne ??
                "Select 1 more point."
              : (
                  translations?.pointFeedbackRemainingMany ??
                  "Select {count} more points."
                ).replace("{count}", String(5 - count));

}

function getSelectedPoints() {
return selectedPoints.map(({ x, y }) => ({ x, y }));
}

function getSelectedPointFractions() {
return selectedPoints.map(({ relativeX, relativeY }) => ({
x: relativeX,
y: relativeY,
}));
}

function setSelectedPointFractions(points) {
if (
!Array.isArray(points) ||
points.length > MAX_POINTS ||
points.some(
({ x, y } = {}) =>
!Number.isFinite(x) ||
!Number.isFinite(y) ||
x < 0 ||
x > 1 ||
y < 0 ||
y > 1,
)
)
throw new Error("Saved Passpoints coordinates are invalid.");

    const image = getImageData();
    if (!image.id && points.length) return false;
    const restored = points.map(({ x, y }) => ({
      x: x * image.width,
      y: y * image.height,
      relativeX: x,
      relativeY: y,
    }));
    if (
      new Set(restored.map(({ x, y }) => `${x}:${y}`)).size !== restored.length
    )
      throw new Error("Saved Passpoints coordinates must be unique.");

    selectedPoints.splice(0, selectedPoints.length, ...restored);
    renderPoints();
    document.dispatchEvent(new CustomEvent("points-changed"));
    return true;

}

function hasFiveSelectedPoints() {
return selectedPoints.length === MAX_POINTS;
}

function setPointSelectionLocked(locked) {
pointSelectionLocked = locked;
clearPointsButton.disabled = locked || selectedPoints.length === 0;
undoPointButton.disabled = locked || selectedPoints.length === 0;
}

document.addEventListener("image-selection-started", resetPoints);
function movePoint(index, relativeX, relativeY, dispatchChange = true) {
const imageData = getImageData();
const point = selectedPoints[index];
const nextX = Math.max(0, Math.min(1, relativeX));
const nextY = Math.max(0, Math.min(1, relativeY));
const nextPoint = { x: nextX _ imageData.width, y: nextY _ imageData.height };
if (
selectedPoints.some(
(otherPoint, otherIndex) =>
otherIndex !== index &&
(isTooClose(nextPoint, otherPoint) ||
(nextPoint.x === otherPoint.x && nextPoint.y === otherPoint.y)),
)
) {
pointFeedback.textContent = t("pointsTooClose");
return false;
}

    point.x = nextPoint.x;
    point.y = nextPoint.y;
    point.relativeX = nextX;
    point.relativeY = nextY;
    const marker = pointsLayer.children[index];
    marker.style.left = `${nextX * 100}%`;
    marker.style.top = `${nextY * 100}%`;
    if (dispatchChange) document.dispatchEvent(new CustomEvent("points-changed"));
    return true;

}

document.addEventListener("image-loaded", resetPoints);
document.addEventListener("reset-points", resetPoints);
document.addEventListener("language-changed", renderPoints);
document.addEventListener("authentication-mode-changed", (event) => {
authenticationMode = event.detail?.mode ?? "register";
repeatingPassword = Boolean(event.detail?.repeating);
toleranceMode = event.detail?.toleranceMode ?? "adaptive";
toleranceRadius = event.detail?.toleranceRadius ?? 10;
renderPoints();
});
selectedImageElement.addEventListener("click", (event) => {
if (
pointSelectionLocked ||
selectedPoints.length >= MAX*POINTS ||
!getImageData().id
)
return;
const imageRect = selectedImageElement.getBoundingClientRect();
const relativeX = Math.max(
0,
Math.min(1, (event.clientX - imageRect.left) / imageRect.width),
);
const relativeY = Math.max(
0,
Math.min(1, (event.clientY - imageRect.top) / imageRect.height),
);
const imageData = getImageData();
const point = {
x: relativeX * imageData.width,
y: relativeY \_ imageData.height,
relativeX,
relativeY,
};
if (
selectedPoints.some(
(selectedPoint) =>
isTooClose(point, selectedPoint) ||
(selectedPoint.x === point.x && selectedPoint.y === point.y),
)
) {
pointFeedback.textContent = t("pointsTooClose");
return;
}

    selectedPoints.push(point);
    renderPoints();
    document.dispatchEvent(new CustomEvent("points-changed"));

});
clearPointsButton.addEventListener("click", resetPoints);
undoPointButton.addEventListener("click", undoLastPoint);
Object.assign(window, {
getSelectedPoints,
getSelectedPointFractions,
setSelectedPointFractions,
hasFiveSelectedPoints,
hasValidPointSpacing,
setPointSelectionLocked,
});
renderPoints();
}

================================================
FILE: frontend/js/visualization/delaunay-view.js
================================================
const delaunayLayer =
document.getElementById("delaunay-layer");

function clearDelaunay() {

    delaunayLayer.innerHTML = "";

}

function drawDelaunay(points) {

    clearDelaunay();


    if (!points || points.length < 3) {
        return;
    }


    const image =
        document.getElementById("selected-image");

    const imageArea =
        document.getElementById("image-area");


    const imageRect =
        image.getBoundingClientRect();

    const areaRect =
        imageArea.getBoundingClientRect();


    delaunayLayer.setAttribute(
        "width",
        areaRect.width
    );

    delaunayLayer.setAttribute(
        "height",
        areaRect.height
    );


    const imageData =
        getImageData();


    if (!imageData) {
        return;
    }


    const visualPoints =
        points.map((point) => {

            const x =
                imageRect.left -
                areaRect.left +
                (point.x / imageData.width) *
                imageRect.width;

            const y =
                imageRect.top -
                areaRect.top +
                (point.y / imageData.height) *
                imageRect.height;

            return {
                x,
                y,
            };
        });


    const triangles =
        calculateDelaunayTriangles(
            visualPoints
        );


    triangles.forEach((triangle) => {

        const p1 =
            visualPoints[triangle[0]];

        const p2 =
            visualPoints[triangle[1]];

        const p3 =
            visualPoints[triangle[2]];


        const polygon =
            document.createElementNS(
                "http://www.w3.org/2000/svg",
                "polygon"
            );


        polygon.setAttribute(
            "points",
            `${p1.x},${p1.y} ${p2.x},${p2.y} ${p3.x},${p3.y}`
        );


        polygon.classList.add(
            "delaunay-triangle"
        );


        delaunayLayer.appendChild(
            polygon
        );
    });

}

function calculateDelaunayTriangles(points) {

    if (points.length < 3) {
        return [];
    }


    const triangles = [];


    for (let i = 0; i < points.length - 2; i++) {

        for (let j = i + 1; j < points.length - 1; j++) {

            for (let k = j + 1; k < points.length; k++) {

                if (
                    isDelaunayTriangle(
                        points,
                        i,
                        j,
                        k
                    )
                ) {
                    triangles.push([
                        i,
                        j,
                        k,
                    ]);
                }
            }
        }
    }


    return removeDuplicateTriangles(
        triangles
    );

}

function isDelaunayTriangle(
points,
i,
j,
k
) {

    const a = points[i];
    const b = points[j];
    const c = points[k];


    const determinant =
        2 *
        (
            a.x * (b.y - c.y) +
            b.x * (c.y - a.y) +
            c.x * (a.y - b.y)
        );


    if (Math.abs(determinant) < 0.000001) {
        return false;
    }


    const d =
        (
            a.x ** 2 +
            a.y ** 2
        ) * (b.y - c.y) +

        (
            b.x ** 2 +
            b.y ** 2
        ) * (c.y - a.y) +

        (
            c.x ** 2 +
            c.y ** 2
        ) * (a.y - b.y);


    const ux = d / determinant;


    const e =
        (
            a.x ** 2 +
            a.y ** 2
        ) * (c.x - b.x) +

        (
            b.x ** 2 +
            b.y ** 2
        ) * (a.x - c.x) +

        (
            c.x ** 2 +
            c.y ** 2
        ) * (b.x - a.x);


    const uy = e / determinant;


    const radiusSquared =
        (ux - a.x) ** 2 +
        (uy - a.y) ** 2;


    const tolerance = 0.000001;


    for (let index = 0; index < points.length; index++) {

        if (
            index === i ||
            index === j ||
            index === k
        ) {
            continue;
        }


        const point =
            points[index];


        const distanceSquared =
            (point.x - ux) ** 2 +
            (point.y - uy) ** 2;


        if (
            distanceSquared <
            radiusSquared - tolerance
        ) {
            return false;
        }
    }


    return true;

}

function removeDuplicateTriangles(
triangles
) {

    const unique =
        new Set();

    const result = [];


    triangles.forEach((triangle) => {

        const key =
            [...triangle]
                .sort((a, b) => a - b)
                .join("-");


        if (!unique.has(key)) {

            unique.add(key);

            result.push(triangle);
        }
    });


    return result;

}

================================================
FILE: frontend/views/account.html
================================================

<div class="account-control">
  <button
    id="account-trigger"
    class="account-trigger"
    type="button"
    aria-expanded="false"
    aria-controls="account-panel"
  >
    <span id="account-avatar" class="account-avatar">?</span
    ><span class="account-trigger-copy"
      ><strong id="account-trigger-name">Mi cuenta</strong
      ><small data-i18n="accountMenu">Mi cuenta</small></span
    ><span aria-hidden="true">⌄</span>
  </button>
  <div id="account-panel" class="account-panel" hidden>
    <div class="account-identity">
      <span id="account-panel-avatar" class="account-avatar">?</span
      ><span
        ><strong id="account-name"></strong><small id="account-email"></small
      ></span>
    </div>
    <nav class="account-actions" aria-label="Opciones de cuenta">
      <button type="button" data-account-action="profile" data-i18n="profile">Mi perfil</button
      ><button type="button" data-account-action="security" data-i18n="security">Seguridad</button
      ><button type="button" data-account-action="appearance">
        <span data-i18n="appearance">Apariencia</span> <span id="account-theme-label"></span></button
      ><button type="button" data-account-action="about" data-i18n="about">
        Acerca de Passpoints
      </button>
    </nav>
    <button id="account-logout" class="account-logout" type="button" data-i18n="logout">
      Cerrar sesión
    </button>
  </div>
</div>
<div
  id="account-dialog"
  class="account-dialog"
  role="dialog"
  aria-modal="true"
  aria-labelledby="account-dialog-title"
  hidden
>
  <div class="account-dialog-backdrop" data-close-account></div>
  <section class="account-dialog-card">
    <button
      class="account-dialog-close"
      type="button"
      aria-label="Cerrar"
      data-close-account
    >
      ×</button
    ><span class="small-label" data-i18n="myAccount">MI CUENTA</span>
    <h2 id="account-dialog-title"></h2>
    <div id="account-dialog-content"></div>
  </section>
</div>

================================================
FILE: frontend/views/auth.html
================================================

<div class="auth-layout">
  <section class="auth-panel">
    <div class="auth-heading">
      <span class="welcome-label">PASSPOINTS</span>
      <h1 id="view-title" data-i18n="authViewTitle">
        Una contraseña que se dibuja.
      </h1>
      <p data-i18n="authIntro">
        Utiliza una imagen y una secuencia de cinco puntos que solo tú conozcas.
      </p>
    </div>
    <div
      class="auth-tabs"
      role="tablist"
      data-i18n-aria-label="userAccess"
      aria-label="Acceso"
    >
      <button
        id="register-tab"
        class="auth-tab is-active"
        type="button"
        role="tab"
        aria-selected="true"
        data-i18n="registerTab"
      >
        Crear cuenta
      </button>
      <button
        id="login-tab"
        class="auth-tab"
        type="button"
        role="tab"
        aria-selected="false"
        data-i18n="loginTab"
      >
        Iniciar sesión
      </button>
      <span class="tab-indicator"></span>
    </div>
    <form id="auth-form" class="auth-form" novalidate>
      <div id="username-field" class="form-group">
        <label class="form-label" for="username" data-i18n="usernameLabel"
          >Nombre de usuario</label
        >
        <div class="input-wrapper">
          <span class="input-icon" aria-hidden="true">@</span
          ><input
            id="username"
            name="username"
            type="text"
            autocomplete="username"
            minlength="3"
            maxlength="100"
            data-i18n-placeholder="usernamePlaceholder"
            placeholder="Tu nombre"
          />
        </div>
      </div>
      <div class="form-group">
        <label class="form-label" for="email" data-i18n="emailLabel"
          >Correo electrónico</label
        >
        <div class="input-wrapper">
          <span class="input-icon" aria-hidden="true">@</span
          ><input
            id="email"
            name="email"
            type="email"
            autocomplete="email"
            maxlength="254"
            required
            data-i18n-placeholder="emailPlaceholder"
            placeholder="nombre@ejemplo.com"
          />
        </div>
      </div>
      <div class="selection-section">
        <div class="section-header">
          <div>
            <span class="section-number">01</span>
            <div>
              <h2 data-i18n="chooseImage">Elige tu imagen</h2>
              <p data-i18n="chooseImageHint">
                Selecciona una escena que puedas recordar.
              </p>
            </div>
          </div>
          <span id="image-status" class="section-status" data-i18n="imageStatus"
            >Sin seleccionar</span
          >
        </div>
        <button
          id="refresh-images"
          class="refresh-images-button"
          type="button"
          data-i18n="refreshImages"
          data-i18n-aria-label="refreshImages"
        >
          Cambiar imágenes
        </button>
        <div
          id="image-options"
          class="image-options"
          aria-label="Imágenes disponibles"
          data-i18n-aria-label="chooseImage"
        ></div>
      </div>
      <section
        id="tolerance-controls"
        class="selection-section tolerance-controls"
        aria-label="Método de tolerancia"
        data-i18n-aria-label="toleranceMethod"
      >
        <div class="section-header method-header">
          <div>
            <span class="section-number">02</span>
            <div>
              <h2 data-i18n="toleranceMethod">Método de tolerancia</h2>
              <p data-i18n="toleranceMethodHint">
                Elige si quieres ajustar la tolerancia automáticamente o
                definirla tú.
              </p>
            </div>
          </div>
        </div>
        <div
          class="tolerance-mode-options"
          role="radiogroup"
          aria-label="Método de tolerancia"
          data-i18n-aria-label="toleranceMethod"
        >
          <label class="tolerance-mode-option">
            <input
              class="tolerance-mode-input"
              type="radio"
              name="tolerance-mode"
              value="adaptive"
              checked
            />
            <span data-i18n="adaptiveTolerance">Automática</span>
          </label>
          <label class="tolerance-mode-option">
            <input
              class="tolerance-mode-input"
              type="radio"
              name="tolerance-mode"
              value="manual"
            />
            <span data-i18n="manualTolerance">Manual</span>
          </label>
        </div>
        <div id="manual-tolerance-controls" class="manual-tolerance-controls" hidden>
          <label class="tolerance-radius-label" for="tolerance-radius">
            <span data-i18n="toleranceRadius">Radio de tolerancia</span>
            <output id="tolerance-radius-value" for="tolerance-radius"
              >10 px</output
            >
          </label>
          <input
            id="tolerance-radius"
            type="range"
            min="5"
            max="30"
            step="1"
            value="10"
            aria-describedby="tolerance-radius-hint"
          />
          <p
            id="tolerance-radius-hint"
            class="tolerance-radius-hint"
            data-i18n="toleranceRadiusHint"
          >
            Selecciona un radio entre 5 y 30 píxeles. Los puntos deben estar
            separados por más del doble del radio.
          </p>
        </div>
      </section>
      <div id="sequence-section" class="selection-section">
        <div class="section-header">
          <div>
            <span class="section-number">03</span>
            <div>
              <h2 data-i18n="createSequence">Crea tu secuencia</h2>
              <p data-i18n="sequencePrompt">
                Selecciona exactamente cinco puntos.
              </p>
            </div>
          </div>
          <div class="point-counter"><strong id="point-count">0/5</strong></div>
        </div>
        <p id="selection-hint" class="selection-hint" data-i18n="selectionHint">
          Primero selecciona una imagen y después marca cinco lugares en el
          orden que prefieras.
        </p>
        <p
          id="password-stage-status"
          class="password-stage-status"
          role="status"
          aria-live="polite"
          hidden
        ></p>
        <div id="image-stage" class="image-stage is-empty">
          <div id="stage-empty" class="stage-empty">
            <div class="empty-illustration">
              <i></i><i></i><i></i><i></i><i></i>
            </div>
            <strong data-i18n="pickImageStage">Selecciona una imagen</strong
            ><span data-i18n="imageStageHint">Aquí aparecerá tu escena</span>
          </div>
          <div id="image-frame" class="image-frame" hidden>
            <img
              id="selected-image"
              src="data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs="
              alt="Imagen elegida para la contraseña gráfica"
              draggable="false"
            />
            <div
              id="points-layer"
              class="points-layer"
              aria-hidden="true"
            ></div>
          </div>
        </div>
        <div class="point-actions">
          <span
            id="point-feedback"
            class="point-feedback"
            aria-live="polite"
            data-i18n="pointFeedbackWaiting"
            >Aún no hay puntos seleccionados.</span
          >
          <div class="point-action-buttons">
            <button
              id="undo-point"
              class="undo-button"
              type="button"
              disabled
              data-i18n-aria-label="undoPoint"
              aria-label="Deshacer el último punto"
            >
              <span aria-hidden="true">↶</span>
            </button>
            <button
              id="clear-points"
              class="reset-button"
              type="button"
              disabled
              data-i18n="resetPoints"
            >
              Reiniciar
            </button>
          </div>
        </div>
      </div>
      <div
        class="analysis-method-selector"
        aria-label="Métodos de análisis"
        data-i18n-aria-label="analysisMethods"
      >
        <div class="section-header method-header">
          <div>
            <span class="section-number">04</span>
            <div>
              <h2 data-i18n="analysisMethods">Métodos de análisis</h2>
              <p data-i18n="analysisMethodsHint">
                Selecciona uno o varios métodos para evaluar tu contraseña.
              </p>
            </div>
          </div>
        </div>
        <div
          class="method-options"
          role="group"
          aria-label="Selecciona un método o varios"
          data-i18n-aria-label="analysisMethodsHint"
        >
          <label class="method-option">
            <input
              class="analysis-method-input"
              type="checkbox"
              value="delaunay_statistical"
            />
            <span data-i18n="delaunayMethodLabel"
              >Trinagulación de Delaunay</span
            >
          </label>
          <label class="method-option">
            <input
              class="analysis-method-input"
              type="checkbox"
              value="mean_distance_convex_hull"
            />
            <span data-i18n="distanceHullMethodLabel"
              >Distancia media + convex hull</span
            >
          </label>
        </div>
      </div>
      <div
        id="analysis-feedback"
        class="feedback feedback-analysis"
        role="status"
        aria-live="polite"
        hidden
      ></div>
      <div
        id="request-feedback"
        class="feedback feedback-error"
        role="alert"
        aria-live="assertive"
        hidden
      ></div>
      <button id="analyze-button" class="analyze-button" type="button" disabled>
        <span id="analyze-label" data-i18n="analyzeSelection"
          >Analizar selección</span
        ><span
          id="analyze-spinner"
          class="spinner"
          aria-hidden="true"
          hidden
        ></span>
      </button>
      <button id="submit-button" class="submit-button" type="submit" disabled>
        <span id="submit-label" data-i18n="savePassword"
          >Guardar contraseña</span
        ><span
          id="submit-spinner"
          class="spinner"
          aria-hidden="true"
          hidden
        ></span>
      </button>
      <button
        id="restart-password-button"
        class="restart-password-button"
        type="button"
        data-i18n="restartPassword"
        hidden
      >
        Guardar otra contraseña
      </button>
    </form>
  </section>

  <aside
    class="visual-panel"
    aria-label="Información sobre Passpoints"
    data-i18n-aria-label="panelInfoAriaLabel"
  >
    <div class="visual-top">
      <span class="visual-badge" data-i18n="visualBadge"
        >SEGURIDAD GRÁFICA</span
      >
      <div class="visual-theme-text">
        <span data-i18n="visualSummary">5 puntos</span
        ><span data-i18n="visualSequence">1 secuencia</span>
      </div>
    </div>
    <div class="visual-card">
      <div class="visual-card-header">
        <div>
          <span data-i18n="visualPassword">TU CONTRASEÑA</span
          ><strong data-i18n="visualSequenceTitle">Una secuencia visual</strong>
        </div>
      </div>
      <div
        class="visual-canvas"
        aria-label="Ejemplo interactivo de una contraseña Passpoints"
      >
        <div class="canvas-decoration decoration-one"></div>
        <div class="canvas-decoration decoration-two"></div>
        <svg
          id="interactive-connection"
          class="connection-line"
          viewBox="0 0 500 500"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path id="interactive-path" d=""></path>
        </svg>
        <div
          class="visual-point point-1"
          data-point="1"
          tabindex="0"
          role="button"
          aria-label="Punto 1. Arrastra para moverlo."
        >
          <span>1</span>
        </div>
        <div
          class="visual-point point-2"
          data-point="2"
          tabindex="0"
          role="button"
          aria-label="Punto 2. Arrastra para moverlo."
        >
          <span>2</span>
        </div>
        <div
          class="visual-point point-3"
          data-point="3"
          tabindex="0"
          role="button"
          aria-label="Punto 3. Arrastra para moverlo."
        >
          <span>3</span>
        </div>
        <div
          class="visual-point point-4"
          data-point="4"
          tabindex="0"
          role="button"
          aria-label="Punto 4. Arrastra para moverlo."
        >
          <span>4</span>
        </div>
        <div
          class="visual-point point-5"
          data-point="5"
          tabindex="0"
          role="button"
          aria-label="Punto 5. Arrastra para moverlo."
        >
          <span>5</span>
        </div>
        <div class="canvas-message">
          <span>PASSPOINTS</span
          ><strong data-i18n="rememberPath"
            >Recuerda el camino,<br />no la contraseña.</strong
          >
        </div>
      </div>
      <div class="visual-card-footer">
        <div>
          <span class="footer-dot"></span
          ><span data-i18n="sequenceProtected">Secuencia protegida</span>
        </div>
        <span>01 — 05</span>
      </div>
    </div>
    <div class="visual-information">
      <span class="information-icon">i</span>
      <div>
        <strong data-i18n="howItWorks">¿Cómo funciona?</strong>
        <p data-i18n="howItWorksText">
          Elige una imagen, selecciona cinco puntos y utiliza la misma secuencia
          cada vez que quieras acceder.
        </p>
      </div>
    </div>

    <section
      id="weak-patterns"
      class="education"
      aria-labelledby="weak-pattern-title"
    >
      <div class="education-heading">
        <span class="small-label" data-i18n="securitySection">SEGURIDAD</span>
        <h2 id="weak-pattern-title" data-i18n="securityHeading">
          Una contraseña más difícil de predecir
        </h2>
        <p data-i18n="securityIntro">
          El análisis comprueba si tus cinco puntos forman patrones demasiado
          fáciles de anticipar.
        </p>
      </div>
      <div class="pattern-grid">
        <button class="pattern-card" type="button" data-pattern="cluster">
          <span class="pattern-visual pattern-cluster" aria-hidden="true"
            ><i></i><i></i><i></i><i></i><i></i></span
          ><span class="pattern-card-content"
            ><strong data-i18n="patternGrouped">Agrupado</strong
            ><span data-i18n="patternGroupDescription"
              >Puntos demasiado concentrados.</span
            ><small data-i18n="patternDescription">Ver más</small></span
          >
        </button>
        <button class="pattern-card" type="button" data-pattern="line">
          <span class="pattern-visual pattern-line" aria-hidden="true"
            ><i></i><i></i><i></i><i></i><i></i></span
          ><span class="pattern-card-content"
            ><strong data-i18n="patternLine">Line / Diag</strong
            ><span data-i18n="patternLineDescription"
              >Puntos alineados en línea o diagonal.</span
            ><small data-i18n="patternDescription">Ver más</small></span
          >
        </button>
        <button class="pattern-card" type="button" data-pattern="regular">
          <span class="pattern-visual pattern-regular" aria-hidden="true"
            ><i></i><i></i><i></i><i></i><i></i></span
          ><span class="pattern-card-content"
            ><strong data-i18n="patternRegular">Regular</strong
            ><span data-i18n="patternRegularDescription"
              >Puntos separados de forma uniforme.</span
            ><small data-i18n="patternDescription">Ver más</small></span
          >
        </button>
        <button class="pattern-card" type="button" data-pattern="angular">
          <span class="pattern-visual pattern-angular" aria-hidden="true"
            ><i></i><i></i><i></i><i></i><i></i></span
          ><span class="pattern-card-content"
            ><strong data-i18n="patternAngular">Angular</strong
            ><span data-i18n="patternAngularDescription"
              >Una estructura geométrica ordenada.</span
            ><small data-i18n="patternDescription">Ver más</small></span
          >
        </button>
      </div>
    </section>

  </aside>
</div>
<div
  id="pattern-modal"
  class="pattern-modal"
  aria-hidden="true"
  role="dialog"
  aria-modal="true"
  aria-labelledby="pattern-modal-title"
>
  <div class="pattern-modal-backdrop"></div>
  <div class="pattern-modal-card">
    <button
      id="pattern-modal-close"
      class="pattern-modal-close"
      type="button"
      aria-label="Cerrar explicación"
      data-i18n-aria-label="patternModalClose"
    >
      ×
    </button>
    <div
      id="modal-pattern-visual"
      class="modal-pattern-visual"
      aria-hidden="true"
    ></div>
    <span
      id="pattern-modal-label"
      class="small-label"
      data-i18n="weakPatternModalLabel"
      >PATRÓN DÉBIL</span
    >
    <h2 id="pattern-modal-title">Patrón agrupado</h2>
    <p id="pattern-modal-description">
      Cuando los puntos se concentran demasiado en una zona, la selección puede
      resultar más predecible.
    </p>
    <div class="pattern-modal-tip">
      <span data-i18n="patternModalTipLabel">Consejo</span>
      <strong id="pattern-modal-tip-text" data-i18n="weakPatternModalTip"
        >Distribuye los puntos por diferentes zonas de la imagen.</strong
      >
    </div>
  </div>
</div>

================================================
FILE: frontend/views/home.html
================================================

<div class="home-topbar">
  <div>
    <span class="small-label" data-i18n="homeSpace">ESPACIO PERSONAL</span>
    <h1 data-i18n="homeTitle">Tu espacio de seguridad gráfica.</h1>
    <p data-i18n="homeIntro">
      Explora información, recursos y novedades sobre autenticación gráfica.
    </p>
  </div>
  <div id="account-mount"></div>
</div>
<div class="home-layout">
  <div class="home-feed">
    <section class="credential-panel">
      <div class="credential-copy">
        <span class="small-label" data-i18n="passpointLabel">TU PASSPOINT</span>
        <h2 id="home-image-name">Tu contraseña gráfica</h2>
        <p id="credential-description">
          Tu acceso está protegido por una secuencia gráfica personal.
        </p>
        <div class="credential-state">
          <span class="status-dot"></span
          ><strong data-i18n="credentialProtected">Contraseña protegida</strong>
        </div>
        <div class="credential-sequence">
          <span class="small-label" data-i18n="sequenceLabel"
            >SECUENCIA DE CINCO PUNTOS</span
          >
          <div id="home-sequence" class="sequence-preview"></div>
        </div>
        <button
          id="security-details-button"
          class="text-action"
          type="button"
        ></button>
      </div>
      <div class="credential-image">
        <img
          id="home-image"
          src="assets/images/coast.svg"
          alt="Imagen utilizada para la contraseña gráfica"
        />
        <div
          id="home-image-points"
          class="home-image-points"
          aria-hidden="true"
        ></div>
      </div>
    </section>
    <section class="repetition-panel" aria-labelledby="repetition-heading">
      <div class="feed-heading">
        <div>
          <span class="small-label" data-i18n="repetitionHistoryTitle"
            >TU PRÁCTICA DURANTE EL REGISTRO</span
          >
          <h2 id="repetition-heading" data-i18n="repetitionChartTitle"
            >Intentos y racha consecutiva</h2
          >
          <p data-i18n="repetitionHistoryIntro">
            El gráfico resume cómo avanzó tu racha al repetir la secuencia para
            crear la cuenta.
          </p>
        </div>
      </div>
      <p
        id="repetition-history-status"
        class="repetition-history-status"
        role="status"
        aria-live="polite"
        data-i18n="repetitionHistoryLoading"
      >
        Cargando historial de repeticiones…
      </p>
      <div id="repetition-results" hidden>
        <div class="repetition-stats">
          <article class="repetition-stat">
            <span data-i18n="repetitionAttempts">Intentos totales</span>
            <strong id="repetition-total">0</strong>
          </article>
          <article class="repetition-stat">
            <span data-i18n="repetitionFailures">Fallos</span>
            <strong id="repetition-failures">0</strong>
          </article>
          <article class="repetition-stat">
            <span data-i18n="repetitionGoal">Intentos hasta la meta</span>
            <strong id="repetition-goal">—</strong>
          </article>
        </div>
        <div class="repetition-chart-scroll">
          <svg
            id="repetition-chart"
            class="repetition-chart"
            viewBox="0 0 640 260"
            role="img"
            aria-labelledby="repetition-chart-title repetition-chart-description"
          >
            <title id="repetition-chart-title"></title>
            <desc id="repetition-chart-description"></desc>
          </svg>
        </div>
        <div class="repetition-legend">
          <span><i class="legend-correct"></i><span data-i18n="repetitionCorrect">Acierto</span></span>
          <span><i class="legend-failure"></i><span data-i18n="repetitionFailure">Fallo</span></span>
          <span><i class="legend-goal"></i><span data-i18n="repetitionGoalLine">Meta: 3 aciertos consecutivos</span></span>
        </div>
        <article class="repetition-conclusion">
          <span class="small-label" data-i18n="repetitionConclusionTitle"
            >CONCLUSIÓN</span
          >
          <p id="repetition-conclusion"></p>
        </article>
      </div>
    </section>
    <section class="education-feed">
      <div class="feed-heading">
        <div>
          <span class="small-label" data-i18n="knowPasspoints"
            >CONOCE PASSPOINTS</span
          >
          <h2 data-i18n="securityRemember">Seguridad que puedes recordar</h2>
        </div>
      </div>
      <article class="education-article article-primary">
        <span class="article-index" data-i18n="homeConceptIndex"
          >01 / CONCEPTO</span
        >
        <h3 data-i18n="homeConceptTitle">¿Qué es una contraseña gráfica?</h3>
        <p data-i18n="homeConceptText">
          En lugar de recordar una cadena de caracteres, reconoces una imagen y
          reproduces una secuencia de puntos que elegiste sobre ella.
        </p>
      </article>
      <div class="article-pair">
        <article class="education-article article-peach">
          <span class="article-index" data-i18n="homeSequenceIndex"
            >02 / TU SECUENCIA</span
          >
          <h3 data-i18n="homeSequenceTitle">Una imagen, cinco puntos</h3>
          <p data-i18n="homeSequenceText">
            La imagen sirve como referencia visual. El orden de los cinco puntos
            forma parte de tu credencial.
          </p>
        </article>
        <article class="education-article article-blue">
          <span class="article-index" data-i18n="homeAnalysisIndex"
            >03 / ANÁLISIS</span
          >
          <h3 data-i18n="homeAnalysisTitle">¿Por qué analizamos tus puntos?</h3>
          <p data-i18n="homeAnalysisText">
            El análisis busca patrones geométricos conocidos que podrían volver
            una selección más predecible.
          </p>
        </article>
      </div>
    </section>
  </div>
  <aside class="home-sidebar">
    <section class="sidebar-section account-security">
      <span class="small-label" data-i18n="accountSecurity"
        >SEGURIDAD DE TU CUENTA</span
      >
      <div class="sidebar-status">
        <span class="status-mark">✓</span>
        <div>
          <strong data-i18n="graphicalAccess">Acceso gráfico activo</strong
          ><small data-i18n="sessionAuthenticated"
            >Tu sesión está autenticada</small
          >
        </div>
      </div>
      <div class="sidebar-divider"></div>
      <strong data-i18n="graphicalAuth">Autenticación gráfica</strong>
      <p data-i18n="validatedMessage">
        Tu imagen y la secuencia de puntos se validaron correctamente.
      </p>
    </section>
    <section class="sidebar-section did-you-know">
      <span class="small-label" data-i18n="didYouKnow">¿SABÍAS QUE...?</span>
      <p data-i18n="pointOrder">
        El orden de los puntos es tan importante como su posición.
      </p>
      <div class="fact-mark">
        5<span data-i18n="pointsInSequence">puntos en secuencia</span>
      </div>
    </section>
    <section class="sidebar-section project-info">
      <span class="small-label" data-i18n="theProject">EL PROYECTO</span>
      <h3>Passpoints</h3>
      <p data-i18n="projectDescription">
        Proyecto de investigación sobre autenticación gráfica y evaluación de
        patrones.
      </p>
    </section>
  </aside>
</div>

================================================
FILE: migrations/env.py
================================================
from logging.config import fileConfig

from alembic import context
from sqlalchemy import engine_from_config, pool

from app.core.config.settings import settings
from app.infrastructure.database.base import Base
from app.infrastructure.database import models # noqa: F401

config = context.config

if config.config_file_name is not None:
fileConfig(config.config_file_name)

database_url = settings.database_url or config.get_main_option("sqlalchemy.url")
config.set_main_option("sqlalchemy.url", database_url.replace("%", "%%"))
target_metadata = Base.metadata

def run_migrations_offline() -> None:
url = database_url
context.configure(
url=url,
target_metadata=target_metadata,
literal_binds=True,
dialect_opts={"paramstyle": "named"},
)
with context.begin_transaction():
context.run_migrations()

def run_migrations_online() -> None:
connectable = engine_from_config(
config.get_section(config.config_ini_section, {}),
prefix="sqlalchemy.",
poolclass=pool.NullPool,
)
with connectable.connect() as connection:
context.configure(connection=connection, target_metadata=target_metadata)
with context.begin_transaction():
context.run_migrations()

if context.is_offline_mode():
run_migrations_offline()
else:
run_migrations_online()

================================================
FILE: migrations/script.py.mako
================================================
"""${message}

Revision ID: ${up_revision}
Revises: ${down_revision | comma,n}
Create Date: ${create_date}
"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa
${imports if imports else ""}

revision: str = ${repr(up_revision)}
down_revision: Union[str, Sequence[str], None] = ${repr(down_revision)}
branch_labels: Union[str, Sequence[str], None] = ${repr(branch_labels)}
depends_on: Union[str, Sequence[str], None] = ${repr(depends_on)}

def upgrade() -> None:
${upgrades if upgrades else "pass"}

def downgrade() -> None:
${downgrades if downgrades else "pass"}

================================================
FILE: migrations/versions/0001_initial_persistence.py
================================================
"""Create initial persistence tables.

Revision ID: 0001_initial_persistence
Revises:
Create Date: 2026-09-21
"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa
from sqlalchemy.dialects import postgresql

revision: str = "0001_initial_persistence"
down_revision: Union[str, Sequence[str], None] = None
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None

def upgrade() -> None:
op.create_table(
"users",
sa.Column("id", postgresql.UUID(as_uuid=True), nullable=False),
sa.Column("username", sa.String(length=100), nullable=False),
sa.Column("password_hash", sa.String(length=255), nullable=False),
sa.Column(
"created_at",
sa.DateTime(timezone=True),
server_default=sa.text("now()"),
nullable=False,
),
sa.Column(
"updated_at",
sa.DateTime(timezone=True),
server_default=sa.text("now()"),
nullable=False,
),
sa.Column("is_active", sa.Boolean(), nullable=False),
sa.PrimaryKeyConstraint("id"),
sa.UniqueConstraint("username"),
)
op.create_index("ix_users_username", "users", ["username"], unique=False)

    op.create_table(
        "graphical_passwords",
        sa.Column("id", postgresql.UUID(as_uuid=True), nullable=False),
        sa.Column("user_id", postgresql.UUID(as_uuid=True), nullable=False),
        sa.Column("image_id", sa.String(length=255), nullable=False),
        sa.Column("verifier", sa.Text(), nullable=False),
        sa.Column(
            "created_at",
            sa.DateTime(timezone=True),
            server_default=sa.text("now()"),
            nullable=False,
        ),
        sa.Column(
            "updated_at",
            sa.DateTime(timezone=True),
            server_default=sa.text("now()"),
            nullable=False,
        ),
        sa.Column("is_active", sa.Boolean(), nullable=False),
        sa.ForeignKeyConstraint(["user_id"], ["users.id"], ondelete="CASCADE"),
        sa.PrimaryKeyConstraint("id"),
    )
    op.create_index(
        "ix_graphical_passwords_user_id",
        "graphical_passwords",
        ["user_id"],
        unique=False,
    )

    op.create_table(
        "study_sessions",
        sa.Column("id", postgresql.UUID(as_uuid=True), nullable=False),
        sa.Column("user_id", postgresql.UUID(as_uuid=True), nullable=True),
        sa.Column("started_at", sa.DateTime(timezone=True), nullable=False),
        sa.Column("completed_at", sa.DateTime(timezone=True), nullable=True),
        sa.Column("duration_ms", sa.Integer(), nullable=True),
        sa.Column(
            "created_at",
            sa.DateTime(timezone=True),
            server_default=sa.text("now()"),
            nullable=False,
        ),
        sa.ForeignKeyConstraint(["user_id"], ["users.id"], ondelete="SET NULL"),
        sa.PrimaryKeyConstraint("id"),
    )
    op.create_index(
        "ix_study_sessions_user_id", "study_sessions", ["user_id"], unique=False
    )

    op.create_table(
        "attempts",
        sa.Column("id", postgresql.UUID(as_uuid=True), nullable=False),
        sa.Column("study_session_id", postgresql.UUID(as_uuid=True), nullable=False),
        sa.Column("duration_ms", sa.Integer(), nullable=False),
        sa.Column("accepted", sa.Boolean(), nullable=False),
        sa.Column("weak", sa.Boolean(), nullable=False),
        sa.Column("detected_patterns", postgresql.ARRAY(sa.String()), nullable=False),
        sa.Column(
            "created_at",
            sa.DateTime(timezone=True),
            server_default=sa.text("now()"),
            nullable=False,
        ),
        sa.ForeignKeyConstraint(
            ["study_session_id"], ["study_sessions.id"], ondelete="CASCADE"
        ),
        sa.PrimaryKeyConstraint("id"),
    )
    op.create_index(
        "ix_attempts_study_session_id",
        "attempts",
        ["study_session_id"],
        unique=False,
    )

def downgrade() -> None:
op.drop_index("ix_attempts_study_session_id", table_name="attempts")
op.drop_table("attempts")
op.drop_index("ix_study_sessions_user_id", table_name="study_sessions")
op.drop_table("study_sessions")
op.drop_index("ix_graphical_passwords_user_id", table_name="graphical_passwords")
op.drop_table("graphical_passwords")
op.drop_index("ix_users_username", table_name="users")
op.drop_table("users")

================================================
FILE: migrations/versions/0002_user_email.py
================================================
"""Add email identity for graphical-only accounts.

Revision ID: 0002_user_email
Revises: 0001_initial_persistence
"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa

revision: str = "0002_user_email"
down_revision: Union[str, Sequence[str], None] = "0001_initial_persistence"
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None

def upgrade() -> None:
op.add_column("users", sa.Column("email", sa.String(length=254), nullable=True))
op.create_index("ix_users_email", "users", ["email"], unique=True)
op.alter_column(
"users",
"password_hash",
existing_type=sa.String(length=255),
nullable=True,
)

def downgrade() -> None:
op.alter_column(
"users",
"password_hash",
existing_type=sa.String(length=255),
nullable=False,
)
op.drop_index("ix_users_email", table_name="users")
op.drop_column("users", "email")

================================================
FILE: migrations/versions/0003_backfill_graphical_password_hash.py
================================================
"""Backfill user password_hash from existing Passpoints verifiers.

Revision ID: 0003_graphical_hash_backfill
Revises: 0002_user_email
"""
from typing import Sequence, Union

from alembic import op

revision: str = "0003_graphical_hash_backfill"
down_revision: Union[str, Sequence[str], None] = "0002_user_email"
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None

def upgrade() -> None:
op.execute(
"""
UPDATE users AS u
SET password_hash = gp.verifier
FROM graphical_passwords AS gp
WHERE gp.user_id = u.id
AND gp.is_active = TRUE
AND u.password_hash IS NULL
"""
)

def downgrade() -> None:
pass

================================================
FILE: migrations/versions/0004_user_graphical_repetition.py
================================================
"""Add graphical password repetition count and verification tracking to users.

Revision ID: 0004_graphical_repetition
Revises: 0003_graphical_hash_backfill
"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa

revision: str = "0004_graphical_repetition"
down_revision: Union[str, Sequence[str], None] = "0003_graphical_hash_backfill"
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None

def upgrade() -> None:
op.add_column(
"users",
sa.Column(
"graphical_password_repetition_count",
sa.Integer(),
nullable=False,
server_default="2",
),
)
op.add_column(
"users",
sa.Column(
"graphical_password_verified",
sa.Boolean(),
nullable=False,
server_default="true",
),
)

def downgrade() -> None:
op.drop_column("users", "graphical_password_verified")
op.drop_column("users", "graphical_password_repetition_count")

================================================
FILE: migrations/versions/0005_user_tolerance.py
================================================
"""Add tolerance grid divisions to users.

Revision ID: 0005_user_tolerance
Revises: 0004_graphical_repetition
"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa

revision: str = "0005_user_tolerance"
down_revision: Union[str, Sequence[str], None] = "0004_graphical_repetition"
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None

def upgrade() -> None:
op.add_column(
"users",
sa.Column(
"tolerance_grid_divisions",
sa.Integer(),
nullable=False,
server_default="5",
),
)

def downgrade() -> None:
op.drop_column("users", "tolerance_grid_divisions")

================================================
FILE: migrations/versions/0006_registration_attempts.py
================================================
"""Persist pending registration attempts until three consecutive successes."""

from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa
from sqlalchemy.dialects import postgresql

revision: str = "0006_registration_attempts"
down_revision: Union[str, Sequence[str], None] = "0005_user_tolerance"
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None

def upgrade() -> None:
op.create_table(
"registration_drafts",
sa.Column("id", postgresql.UUID(as_uuid=True), nullable=False),
sa.Column("username", sa.String(length=100), nullable=False),
sa.Column("email", sa.String(length=254), nullable=False),
sa.Column("image_id", sa.String(length=255), nullable=False),
sa.Column("image_width", sa.Integer(), nullable=False),
sa.Column("image_height", sa.Integer(), nullable=False),
sa.Column("verifier", sa.Text(), nullable=True),
sa.Column("tolerance_grid_divisions", sa.Integer(), nullable=False),
sa.Column(
"consecutive_successes",
sa.Integer(),
server_default="1",
nullable=False,
),
sa.Column("attempt_count", sa.Integer(), server_default="1", nullable=False),
sa.Column("is_completed", sa.Boolean(), server_default="false", nullable=False),
sa.Column("user_id", postgresql.UUID(as_uuid=True), nullable=True),
sa.Column(
"created_at",
sa.DateTime(timezone=True),
server_default=sa.text("now()"),
nullable=False,
),
sa.Column(
"updated_at",
sa.DateTime(timezone=True),
server_default=sa.text("now()"),
nullable=False,
),
sa.ForeignKeyConstraint(["user_id"], ["users.id"], ondelete="SET NULL"),
sa.PrimaryKeyConstraint("id"),
)
op.create_index(
"ix_registration_drafts_username",
"registration_drafts",
["username"],
)
op.create_index(
"ix_registration_drafts_email",
"registration_drafts",
["email"],
)
op.create_table(
"registration_attempts",
sa.Column("id", postgresql.UUID(as_uuid=True), nullable=False),
sa.Column("registration_id", postgresql.UUID(as_uuid=True), nullable=False),
sa.Column("attempt_number", sa.Integer(), nullable=False),
sa.Column("is_correct", sa.Boolean(), nullable=False),
sa.Column("consecutive_successes", sa.Integer(), nullable=False),
sa.Column(
"created_at",
sa.DateTime(timezone=True),
server_default=sa.text("now()"),
nullable=False,
),
sa.ForeignKeyConstraint(
["registration_id"],
["registration_drafts.id"],
ondelete="CASCADE",
),
sa.PrimaryKeyConstraint("id"),
)
op.create_index(
"ix_registration_attempts_registration_id",
"registration_attempts",
["registration_id"],
)

def downgrade() -> None:
op.drop_index(
"ix_registration_attempts_registration_id",
table_name="registration_attempts",
)
op.drop_table("registration_attempts")
op.drop_index("ix_registration_drafts_email", table_name="registration_drafts")
op.drop_index("ix_registration_drafts_username", table_name="registration_drafts")
op.drop_table("registration_drafts")

================================================
FILE: migrations/versions/0007_coordinate_tolerance.py
================================================
"""Replace Passpoints grid divisions with coordinate-based tolerance.

Revision ID: 0007_coordinate_tolerance
Revises: 0006_registration_attempts
"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa

revision: str = "0007_coordinate_tolerance"
down_revision: Union[str, Sequence[str], None] = "0006_registration_attempts"
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None

def upgrade() -> None:
op.execute("DELETE FROM registration_drafts WHERE is_completed = FALSE")
op.add_column(
"graphical_passwords",
sa.Column("encrypted_points", sa.Text(), nullable=True),
)
op.add_column(
"graphical_passwords",
sa.Column("tolerance_radius", sa.Integer(), server_default="10", nullable=False),
)
op.add_column(
"registration_drafts",
sa.Column("encrypted_points", sa.Text(), nullable=True),
)
op.add_column(
"registration_drafts",
sa.Column("tolerance_radius", sa.Integer(), server_default="10", nullable=False),
)
op.drop_column("registration_drafts", "tolerance_grid_divisions")
op.drop_column("users", "tolerance_grid_divisions")

def downgrade() -> None:
op.add_column(
"users",
sa.Column(
"tolerance_grid_divisions",
sa.Integer(),
server_default="5",
nullable=False,
),
)
op.add_column(
"registration_drafts",
sa.Column(
"tolerance_grid_divisions",
sa.Integer(),
server_default="5",
nullable=False,
),
)
op.drop_column("registration_drafts", "tolerance_radius")
op.drop_column("registration_drafts", "encrypted_points")
op.drop_column("graphical_passwords", "tolerance_radius")
op.drop_column("graphical_passwords", "encrypted_points")

================================================
FILE: migrations/versions/0008_adaptive_tolerance.py
================================================
"""Track successful registration deviations for adaptive tolerance.

Revision ID: 0008_adaptive_tolerance
Revises: 0007_coordinate_tolerance
"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa

revision: str = "0008_adaptive_tolerance"
down_revision: Union[str, Sequence[str], None] = "0007_coordinate_tolerance"
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None

def upgrade() -> None:
op.add_column(
"registration_drafts",
sa.Column(
"max_successful_deviation",
sa.Float(),
server_default="0",
nullable=False,
),
)

def downgrade() -> None:
op.drop_column("registration_drafts", "max_successful_deviation")

================================================
FILE: migrations/versions/0009_tolerance_modes.py
================================================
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

================================================
FILE: reports/.gitkeep
================================================
[Empty file]

================================================
FILE: scripts/audit/audit_reference_patterns.py
================================================
from **future** import annotations

import json
import sys
from pathlib import Path

ROOT = Path(**file**).resolve().parents[2]
sys.path.insert(0, str(ROOT))

from app.domain.point import Point
from app.application.analysis.service import AnalysisService

PATTERNS_FILE = (
ROOT
/ "test_data"
/ "patterns"
/ "reference_patterns.json"
)

def load_data() -> dict:
with PATTERNS_FILE.open("r", encoding="utf-8") as file:
return json.load(file)

def main() -> int:
data = load_data()
service = AnalysisService()

    failures = []

    print("=" * 60)
    print("PASSPOINTS API - AUDITORÍA DE PATRONES")
    print("=" * 60)

    for case in data["cases"]:
        points = [
            Point(**point)
            for point in case["points"]
        ]

        result = service.analyze(
            points,
            data["image_width"],
            data["image_height"],
            data["alpha"],
        )

        security = result.security
        expected_weak = case["expected_weak"]
        expected_pattern = case.get("expected_pattern")

        weak_ok = security.is_weak == expected_weak

        pattern_ok = (
            expected_pattern is None
            or expected_pattern in security.patterns
        )

        ok = weak_ok and pattern_ok

        status = "OK" if ok else "FAIL"

        print(
            f"[{status}] {case['name']} | "
            f"esperado={expected_pattern or 'ninguno'} | "
            f"obtenido={security.patterns or 'ninguno'}"
        )

        if not ok:
            failures.append(case["name"])

    print("\n" + "=" * 60)

    if failures:
        print(f"FALLAS: {len(failures)}")
        for failure in failures:
            print(f" - {failure}")
        return 1

    print(f"RESULTADO: {len(data['cases'])}/{len(data['cases'])} casos correctos")
    print("ESTADO: OK")
    return 0

if **name** == "**main**":
raise SystemExit(main())

================================================
FILE: scripts/audit/run_audit.py
================================================
import json
import subprocess
import sys
from pathlib import Path

from fastapi.testclient import TestClient

ROOT = Path(**file**).resolve().parents[2]
sys.path.insert(0, str(ROOT))

from app.main import app

REFERENCE_FILE = ROOT / "test_data" / "patterns" / "reference_patterns.json"
SYNTHETIC_FILE = ROOT / "test_data" / "patterns" / "audit_cases.json"

client = TestClient(app)

def load_cases(path: Path) -> dict:
with path.open("r", encoding="utf-8") as file:
return json.load(file)

def expected_patterns(case: dict) -> list[str]:
if "expected_patterns" in case:
return case["expected_patterns"]

    return {
        "clustered_1": ["Patrón agrupado"],
        "regular_1": ["Patrón regular"],
        "line_1": ["Patrón Line"],
        "diagonal_1": ["Patrón Diag"],
        "random_1": [],
    }[case["name"]]

def expected_rejections(case: dict) -> tuple[bool, bool]:
if "expected_perimeter_reject" in case:
return (
case["expected_perimeter_reject"],
case["expected_angle_reject"],
)

    return {
        "clustered_1": (True, False),
        "regular_1": (True, False),
        "line_1": (False, True),
        "diagonal_1": (False, True),
        "random_1": (False, False),
    }[case["name"]]

def transformed_case(case: dict, name: str, transform) -> dict:
return {
\*\*case,
"name": name,
"points": [
{
"x": transform(point["x"], point["y"])[0],
"y": transform(point["x"], point["y"])[1],
}
for point in case["points"]
],
}

def build_cases() -> tuple[dict, ...]:
reference = load_cases(REFERENCE_FILE)
synthetic = load_cases(SYNTHETIC_FILE)

    cases = [
        {
            **case,
            "expected_patterns": expected_patterns(case),
        }
        for case in reference["cases"]
    ]

    cases.extend(synthetic["cases"])

    regular = next(
        case
        for case in synthetic["cases"]
        if case["name"] == "synthetic_regular"
    )

    cases.extend(
        (
            transformed_case(
                regular,
                "translated_regular",
                lambda x, y: (x + 120, y + 80),
            ),
            transformed_case(
                regular,
                "scaled_regular",
                lambda x, y: (x * 0.65 + 300, y * 0.65 + 180),
            ),
            transformed_case(
                regular,
                "perturbed_regular",
                lambda x, y: (x, y),
            ),
        )
    )

    perturbations = [
        (0, 0),
        (4, -3),
        (-3, 3),
        (3, 2),
        (-2, -2),
    ]

    cases[-1]["points"] = [
        {
            "x": point["x"] + delta[0],
            "y": point["y"] + delta[1],
        }
        for point, delta in zip(
            cases[-1]["points"],
            perturbations,
        )
    ]

    return tuple(cases)

def audit_case(
case: dict,
image_width: int,
image_height: int,
alpha: float,
) -> bool:
response = client.post(
"/api/v1/analysis",
json={
"image_width": image_width,
"image_height": image_height,
"alpha": alpha,
"points": case["points"],
},
)

    if response.status_code != 200:
        print(
            f"[FAIL] {case['name']}: "
            f"status={response.status_code}"
        )
        return False

    security = response.json()["security"]

    expected_weak = case["expected_weak"]
    expected = case["expected_patterns"]
    expected_perimeter, expected_angle = expected_rejections(case)
    actual = security["patterns"]
    result = response.json()

    passed = (
        security["is_weak"] == expected_weak
        and set(actual) == set(expected)
        and result["perimeter_test"]["reject_null"]
        == expected_perimeter
        and result["angle_test"]["reject_null"] == expected_angle
    )

    marker = "OK" if passed else "FAIL"

    print(
        f"[{marker}] {case['name']}: "
        f"weak={security['is_weak']} "
        f"patterns={actual} "
        f"perimeter_reject={result['perimeter_test']['reject_null']} "
        f"angle_reject={result['angle_test']['reject_null']}"
    )

    if not passed:
        print(
            f"       expected weak={expected_weak} "
            f"patterns={expected}"
        )

    return passed

def audit_patterns() -> bool:
data = load_cases(SYNTHETIC_FILE)

    print("\n[CHECK] Auditoría de patrones")

    results = [
        audit_case(
            case,
            data["image_width"],
            data["image_height"],
            data["alpha"],
        )
        for case in build_cases()
    ]

    passed = sum(results)

    print(
        f"Patrones: {passed}/{len(results)} casos correctos"
    )

    return passed == len(results)

def run_pytest(label: str, path: str) -> bool:
print(f"\n[CHECK] {label}")

    result = subprocess.run(
        [sys.executable, "-m", "pytest", path, "-q"],
        cwd=ROOT,
    )

    if result.returncode == 0:
        print("[OK]")
        return True

    print("[FAIL]")
    return False

def main() -> int:
print("=" _ 60)
print("PASSPOINTS API - AUDITORÍA GENERAL")
print("=" _ 60)

    checks = [
        audit_patterns(),
        run_pytest(
            "Tests unitarios",
            "tests/unit",
        ),
        run_pytest(
            "Tests de integración",
            "tests/integration",
        ),
        run_pytest(
            "Tests de rendimiento",
            "tests/performance",
        ),
        run_pytest(
            "Suite completa",
            "tests",
        ),
    ]

    passed = sum(checks)

    print("\n" + "=" * 60)
    print("RESUMEN")
    print("=" * 60)
    print(f"Checks correctos: {passed}/{len(checks)}")

    if passed == len(checks):
        print("ESTADO: OK")
        return 0

    print("ESTADO: FAIL")
    return 1

if **name** == "**main**":
raise SystemExit(main())

================================================
FILE: test_data/patterns/audit_cases.json
================================================
{
"image_width": 1920,
"image_height": 1080,
"alpha": 0.05,
"cases": [
{
"name": "synthetic_grouped",
"description": "Cinco puntos compactos",
"expected_weak": true,
"expected_perimeter_reject": true,
"expected_angle_reject": false,
"expected_patterns": ["Patrón agrupado"],
"points": [
{ "x": 420, "y": 350 },
{ "x": 470, "y": 390 },
{ "x": 510, "y": 430 },
{ "x": 550, "y": 370 },
{ "x": 500, "y": 480 }
]
},
{
"name": "synthetic_regular",
"description": "Estructura regular tipo rejilla",
"expected_weak": true,
"expected_perimeter_reject": true,
"expected_angle_reject": false,
"expected_patterns": ["Patrón regular"],
"points": [
{ "x": 400, "y": 300 },
{ "x": 700, "y": 300 },
{ "x": 1000, "y": 300 },
{ "x": 700, "y": 600 },
{ "x": 1000, "y": 600 }
]
},
{
"name": "synthetic_horizontal_line",
"description": "Puntos aproximadamente horizontales",
"expected_weak": true,
"expected_perimeter_reject": false,
"expected_angle_reject": true,
"expected_patterns": ["Patrón Line"],
"points": [
{ "x": 200, "y": 500 },
{ "x": 500, "y": 505 },
{ "x": 800, "y": 495 },
{ "x": 1100, "y": 502 },
{ "x": 1400, "y": 498 }
]
},
{
"name": "synthetic_vertical_line",
"description": "Puntos aproximadamente verticales",
"expected_weak": true,
"expected_perimeter_reject": true,
"expected_angle_reject": true,
"expected_patterns": ["Patrón Line"],
"points": [
{ "x": 800, "y": 150 },
{ "x": 805, "y": 350 },
{ "x": 795, "y": 550 },
{ "x": 802, "y": 750 },
{ "x": 798, "y": 950 }
]
},
{
"name": "synthetic_oblique_line",
"description": "Puntos aproximadamente alineados con pendiente positiva",
"expected_weak": true,
"expected_perimeter_reject": false,
"expected_angle_reject": true,
"expected_patterns": ["Patrón Line"],
"points": [
{ "x": 250, "y": 220 },
{ "x": 550, "y": 385 },
{ "x": 850, "y": 535 },
{ "x": 1150, "y": 705 },
{ "x": 1450, "y": 850 }
]
},
{
"name": "synthetic_diagonal",
"description": "Puntos aproximadamente alineados con pendiente negativa",
"expected_weak": true,
"expected_perimeter_reject": false,
"expected_angle_reject": true,
"expected_patterns": ["Patrón Diag"],
"points": [
{ "x": 300, "y": 800 },
{ "x": 600, "y": 600 },
{ "x": 900, "y": 400 },
{ "x": 1200, "y": 200 },
{ "x": 1500, "y": 100 }
]
},
{
"name": "synthetic_angular",
"description": "Configuración no lineal con ángulos atípicos",
"expected_weak": true,
"expected_perimeter_reject": false,
"expected_angle_reject": true,
"expected_patterns": ["Patrón angular"],
"points": [
{ "x": 1177, "y": 340 },
{ "x": 1220, "y": 352 },
{ "x": 159, "y": 521 },
{ "x": 1543, "y": 765 },
{ "x": 729, "y": 156 }
]
},
{
"name": "synthetic_no_pattern",
"description": "Distribución sin regularidad evidente",
"expected_weak": false,
"expected_perimeter_reject": false,
"expected_angle_reject": false,
"expected_patterns": [],
"points": [
{ "x": 214, "y": 173 },
{ "x": 843, "y": 921 },
{ "x": 1472, "y": 284 },
{ "x": 1165, "y": 735 },
{ "x": 521, "y": 492 }
]
},
{
"name": "synthetic_perimeter_anomaly_without_pattern",
"description": "Perímetros atípicos sin forma geométrica específica",
"expected_weak": false,
"expected_perimeter_reject": true,
"expected_angle_reject": false,
"expected_patterns": [],
"points": [
{ "x": 1133, "y": 346 },
{ "x": 1247, "y": 201 },
{ "x": 1268, "y": 317 },
{ "x": 270, "y": 316 },
{ "x": 893, "y": 385 }
]
}
]
}

================================================
FILE: test_data/patterns/reference_patterns.json
================================================
{
"image_width": 1920,
"image_height": 1080,
"alpha": 0.05,
"cases": [
{
"name": "random_1",
"description": "Distribución sin patrón geométrico evidente",
"expected_weak": false,
"points": [
{ "x": 214, "y": 173 },
{ "x": 843, "y": 921 },
{ "x": 1472, "y": 284 },
{ "x": 1165, "y": 735 },
{ "x": 521, "y": 492 }
]
},
{
"name": "clustered_1",
"description": "Puntos concentrados en una región",
"expected_weak": true,
"points": [
{ "x": 420, "y": 350 },
{ "x": 470, "y": 390 },
{ "x": 510, "y": 430 },
{ "x": 550, "y": 370 },
{ "x": 500, "y": 480 }
]
},
{
"name": "regular_1",
"description": "Puntos distribuidos siguiendo una estructura regular",
"expected_weak": true,
"points": [
{ "x": 400, "y": 300 },
{ "x": 700, "y": 300 },
{ "x": 1000, "y": 300 },
{ "x": 700, "y": 600 },
{ "x": 1000, "y": 600 }
]
},
{
"name": "line_1",
"description": "Puntos aproximadamente alineados",
"expected_weak": true,
"points": [
{ "x": 250, "y": 220 },
{ "x": 550, "y": 385 },
{ "x": 850, "y": 535 },
{ "x": 1150, "y": 705 },
{ "x": 1450, "y": 850 }
]
},
{
"name": "diagonal_1",
"description": "Patrón diagonal",
"expected_weak": true,
"points": [
{ "x": 300, "y": 800 },
{ "x": 600, "y": 600 },
{ "x": 900, "y": 400 },
{ "x": 1200, "y": 200 },
{ "x": 1500, "y": 100 }
]
}
]
}

================================================
FILE: tests/**init**.py
================================================
[Empty file]

================================================
FILE: tests/test_environment.py
================================================
def test_environment_is_working():
assert True

================================================
FILE: tests/e2e/**init**.py
================================================
[Empty file]

================================================
FILE: tests/frontend/email_validation.test.cjs
================================================
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

const authSource = readFileSync(
path.resolve(\_\_dirname, "../../frontend/js/auth.js"),
"utf8",
);
const context = vm.createContext({});
vm.runInContext(authSource, context);

test("email validation rejects empty, too-short, and oversized values", () => {
assert.equal(context.validateEmailAddress(" "), "emailRequired");
assert.equal(context.validateEmailAddress("a@b."), "emailTooShort");
assert.equal(context.validateEmailAddress(`${"a".repeat(250)}@b.co`), "emailTooLong");
});

test("email validation rejects malformed addresses and accepts normalized input", () => {
for (const email of [
"name.example.com",
"name@localhost",
"name@@example.com",
"name @example.com",
"name@example .com",
]) {
assert.equal(context.validateEmailAddress(email), "emailInvalid", email);
}

assert.equal(context.validateEmailAddress(" Name@Example.com "), "");
const maxLengthEmail = `${"a".repeat(249)}@b.co`;
assert.equal(maxLengthEmail.length, 254);
assert.equal(context.validateEmailAddress(maxLengthEmail), "");
});

================================================
FILE: tests/frontend/image_selector.test.cjs
================================================
const assert = require("node:assert/strict");
const { existsSync, readFileSync } = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

const selectorPath = path.resolve(
\_\_dirname,
"../../frontend/js/image-selector.js",
);
const selectorSource = readFileSync(selectorPath, "utf8");
const selectorContext = vm.createContext({ window: {} });
vm.runInContext(selectorSource, selectorContext);

test("image catalog contains at least twenty distinct image IDs", () => {
const images = vm.runInContext(
"PASSPOINT_IMAGES.map(({id, src}) => ({id, src}))",
selectorContext,
);
const imageIds = Array.from(images, (image) => image.id);

assert.ok(imageIds.length >= 20);
assert.equal(new Set(imageIds).size, imageIds.length);
assert.ok(
Array.from(images, (image) =>
existsSync(path.resolve(\_\_dirname, "../../frontend", image.src)),
).every(Boolean),
);
});

test("registration image sampling returns five unique catalog images", () => {
const selected = vm.runInContext(
"selectRandomImages(PASSPOINT_IMAGES, 5, () => 0)",
selectorContext,
);
const selectedIds = Array.from(selected, (image) => image.id);
const catalogIds = vm.runInContext(
"PASSPOINT_IMAGES.map((image) => image.id)",
selectorContext,
);

assert.equal(selectedIds.length, 5);
assert.equal(new Set(selectedIds).size, 5);
assert.ok(selectedIds.every((id) => catalogIds.includes(id)));
});

test("registration sampling can produce different sets on a later selection", () => {
const seededRandom = (seed) => () => {
seed = (seed \* 9301 + 49297) % 233280;
return seed / 233280;
};
selectorContext.random = seededRandom(1);
const first = vm.runInContext(
"selectRandomImages(PASSPOINT_IMAGES, 5, random)",
selectorContext,
);
selectorContext.random = seededRandom(2);
const second = vm.runInContext(
"selectRandomImages(PASSPOINT_IMAGES, 5, random)",
selectorContext,
);
delete selectorContext.random;

const firstIds = Array.from(first, (image) => image.id).sort();
const secondIds = Array.from(second, (image) => image.id).sort();
assert.notDeepEqual(firstIds, secondIds);
});

test("registration image sampling fails if the catalog is too small", () => {
assert.throws(
() =>
vm.runInContext(
"selectRandomImages([{id: 'one'}, {id: 'one'}], 5)",
selectorContext,
),
/Cannot choose 5 images/,
);
});

================================================
FILE: tests/frontend/point_selector.test.cjs
================================================
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

const selectorSource = readFileSync(
path.resolve(\_\_dirname, "../../frontend/js/point-selector.js"),
"utf8",
);

function createElement() {
const listeners = new Map();
const pointerCaptures = new Set();
return {
children: [],
disabled: false,
style: {},
textContent: "",
setAttribute() {},
addEventListener(type, listener) {
listeners.set(type, listener);
},
click(event = {}) {
listeners.get("click")?.(event);
},
dispatch(type, event = {}) {
listeners.get(type)?.(event);
},
setPointerCapture(pointerId) {
pointerCaptures.add(pointerId);
},
hasPointerCapture(pointerId) {
return pointerCaptures.has(pointerId);
},
releasePointerCapture(pointerId) {
pointerCaptures.delete(pointerId);
},
replaceChildren() {
this.children = [];
},
appendChild(child) {
this.children.push(child);
},
getBoundingClientRect() {
return { left: 0, top: 0, width: 100, height: 100 };
},
};
}

test("undo removes the most recently selected point and respects the lock", () => {
const elements = new Map(
[
"points-layer",
"point-count",
"clear-points",
"undo-point",
"selected-image",
"point-feedback",
].map((id) => [id, createElement()]),
);
const dispatchedEvents = [];
const document = {
getElementById: (id) => elements.get(id),
createElement,
addEventListener() {},
dispatchEvent(event) {
dispatchedEvents.push(event.type);
},
};
const context = vm.createContext({
document,
window: {},
CustomEvent: class CustomEvent {
constructor(type) {
this.type = type;
}
},
getImageData: () => ({ id: "test-image", width: 1920, height: 1080 }),
});

vm.runInContext(selectorSource, context);
vm.runInContext("initializePointSelector()", context);

const image = elements.get("selected-image");
image.click({ clientX: 15, clientY: 20 });
image.click({ clientX: 50, clientY: 40 });
assert.equal(elements.get("point-count").textContent, "2/5");
assert.equal(elements.get("undo-point").disabled, false);

elements.get("undo-point").click();
assert.equal(elements.get("point-count").textContent, "1/5");
assert.deepEqual(
elements
.get("points-layer")
.children.map(({ textContent }) => textContent),
["1"],
);
assert.equal(context.window.getSelectedPoints()[0].x, (15 \* 1920) / 100);

context.window.setPointSelectionLocked(true);
elements.get("undo-point").click();
assert.equal(elements.get("point-count").textContent, "1/5");
context.window.setPointSelectionLocked(false);
elements.get("undo-point").click();
assert.equal(elements.get("point-count").textContent, "0/5");
assert.equal(elements.get("undo-point").disabled, true);
assert.equal(
dispatchedEvents.filter((type) => type === "points-changed").length,
4,
);
});

test("selected points can be dragged without changing their sequence order", () => {
const elements = new Map(
[
"points-layer",
"point-count",
"clear-points",
"undo-point",
"selected-image",
"point-feedback",
].map((id) => [id, createElement()]),
);
const dispatchedEvents = [];
const document = {
getElementById: (id) => elements.get(id),
createElement,
addEventListener() {},
dispatchEvent(event) {
dispatchedEvents.push(event.type);
},
};
const context = vm.createContext({
document,
window: {},
CustomEvent: class CustomEvent {
constructor(type) {
this.type = type;
}
},
getImageData: () => ({ id: "test-image", width: 1920, height: 1080 }),
t: () => "Points are too close.",
});

vm.runInContext(selectorSource, context);
vm.runInContext("initializePointSelector()", context);

const image = elements.get("selected-image");
image.click({ clientX: 15, clientY: 20 });
image.click({ clientX: 50, clientY: 40 });
const firstMarker = elements.get("points-layer").children[0];

firstMarker.dispatch("pointerdown", {
pointerId: 1,
preventDefault() {},
});
firstMarker.dispatch("pointermove", {
pointerId: 1,
clientX: 70,
clientY: 70,
});
firstMarker.dispatch("pointerup", { pointerId: 1 });

const points = context.window.getSelectedPoints();
assert.equal(points[0].x, 0.7 _ 1920);
assert.equal(points[0].y, 0.7 _ 1080);
assert.equal(points[1].x, 0.5 \* 1920);
assert.equal(elements.get("points-layer").children[0].style.left, "70%");
assert.deepEqual(
dispatchedEvents.filter((type) => type === "points-changed"),
["points-changed", "points-changed", "points-changed"],
);

context.window.setPointSelectionLocked(true);
firstMarker.dispatch("pointerdown", {
pointerId: 2,
preventDefault() {},
});
firstMarker.dispatch("pointermove", {
pointerId: 2,
clientX: 20,
clientY: 30,
});
assert.equal(context.window.getSelectedPoints()[0].x, 0.7 \* 1920);
});

test("selecting points inside each other's tolerance radius shows feedback", () => {
const elements = new Map(
[
"points-layer",
"point-count",
"clear-points",
"undo-point",
"selected-image",
"point-feedback",
"tolerance-radius",
].map((id) => [id, createElement()]),
);
elements.get("tolerance-radius").value = "10";
const document = {
getElementById: (id) => elements.get(id),
createElement,
addEventListener() {},
dispatchEvent() {},
};
const context = vm.createContext({
document,
window: {},
CustomEvent: class CustomEvent {
constructor(type) {
this.type = type;
}
},
getImageData: () => ({ id: "test-image", width: 1920, height: 1080 }),
t: () => "Points are too close.",
});

vm.runInContext(selectorSource, context);
vm.runInContext("initializePointSelector()", context);

const image = elements.get("selected-image");
image.click({ clientX: 25, clientY: 25 });
image.click({ clientX: 26, clientY: 25 });

assert.equal(elements.get("point-count").textContent, "1/5");
assert.equal(elements.get("point-feedback").textContent, "Points are too close.");
});

test("login point selection is not constrained by a registration radius", () => {
const elements = new Map(
[
"points-layer",
"point-count",
"clear-points",
"undo-point",
"selected-image",
"point-feedback",
"tolerance-radius",
].map((id) => [id, createElement()]),
);
elements.get("tolerance-radius").value = "20";
const listeners = new Map();
const document = {
getElementById: (id) => elements.get(id),
createElement,
addEventListener(type, listener) {
listeners.set(type, listener);
},
dispatchEvent(event) {
listeners.get(event.type)?.(event);
},
};
const context = vm.createContext({
document,
window: {},
CustomEvent: class CustomEvent {
constructor(type) {
this.type = type;
}
},
getImageData: () => ({ id: "test-image", width: 1920, height: 1080 }),
t: () => "Points are too close.",
});

vm.runInContext(selectorSource, context);
vm.runInContext("initializePointSelector()", context);
document.dispatchEvent({
type: "authentication-mode-changed",
detail: { mode: "login", repeating: false },
});

const image = elements.get("selected-image");
image.click({ clientX: 25, clientY: 25 });
image.click({ clientX: 26, clientY: 25 });

assert.equal(elements.get("point-count").textContent, "2/5");
});

test("manual tolerance expands the required registration point spacing", () => {
const elements = new Map(
[
"points-layer",
"point-count",
"clear-points",
"undo-point",
"selected-image",
"point-feedback",
].map((id) => [id, createElement()]),
);
const listeners = new Map();
const document = {
getElementById: (id) => elements.get(id),
createElement,
addEventListener(type, listener) {
listeners.set(type, listener);
},
dispatchEvent(event) {
listeners.get(event.type)?.(event);
},
};
const context = vm.createContext({
document,
window: {},
CustomEvent: class CustomEvent {
constructor(type) {
this.type = type;
}
},
getImageData: () => ({ id: "test-image", width: 1920, height: 1080 }),
t: () => "Points are too close.",
});

vm.runInContext(selectorSource, context);
vm.runInContext("initializePointSelector()", context);
document.dispatchEvent({
type: "authentication-mode-changed",
detail: {
mode: "register",
repeating: false,
toleranceMode: "manual",
toleranceRadius: 30,
},
});

const image = elements.get("selected-image");
image.click({ clientX: 10, clientY: 10 });
image.click({ clientX: 12, clientY: 10 });

assert.equal(elements.get("point-count").textContent, "1/5");
assert.equal(elements.get("point-feedback").textContent, "Points are too close.");
});

================================================
FILE: tests/integration/**init**.py
================================================
[Empty file]

================================================
FILE: tests/integration/api/test_analysis.py
================================================
from fastapi.testclient import TestClient
import pytest

from app.main import app
from app.statistics.angle_test.test import run_test as run_angle_test
from app.statistics.perimeter_test.test import (
run_test as run_perimeter_test,
)

client = TestClient(app)

def valid_request() -> dict:
return {
"points": [
{"x": 100, "y": 100},
{"x": 500, "y": 100},
{"x": 500, "y": 500},
{"x": 100, "y": 500},
{"x": 300, "y": 300},
],
"image_width": 1920,
"image_height": 1080,
"alpha": 0.05,
}

def test_health_endpoint():
response = client.get("/health")

    assert response.status_code == 200
    assert response.json() == {"status": "ok"}

def test_analysis_endpoint_returns_complete_result():
response = client.post(
"/api/v1/analysis",
json=valid_request(),
)

    assert response.status_code == 200

    data = response.json()

    assert len(data["points"]) == 5
    assert len(data["triangles"]) > 0

    assert data["average_perimeter"] > 0
    assert 0 < data["average_max_angle"] < 180

    expected_perimeter = run_perimeter_test(
        average_perimeter=data["average_perimeter"],
        image_width=1920,
        image_height=1080,
        alpha=0.05,
    )
    expected_angle = run_angle_test(
        average_max_angle=data["average_max_angle"],
        alpha=0.05,
    )

    assert data["perimeter_test"]["statistic"] == pytest.approx(
        expected_perimeter.statistic
    )
    assert data["perimeter_test"]["critical_value"] == pytest.approx(
        expected_perimeter.critical_value
    )
    assert data["perimeter_test"]["alpha"] == pytest.approx(
        expected_perimeter.alpha
    )
    assert data["perimeter_test"]["reject_null"] is expected_perimeter.reject_null

    assert data["angle_test"]["statistic"] == pytest.approx(
        expected_angle.statistic
    )
    assert data["angle_test"]["critical_value"] == pytest.approx(
        expected_angle.critical_value
    )
    assert data["angle_test"]["alpha"] == pytest.approx(
        expected_angle.alpha
    )
    assert data["angle_test"]["reject_null"] is expected_angle.reject_null

    assert "statistic" in data["perimeter_test"]
    assert "critical_value" in data["perimeter_test"]
    assert "reject_null" in data["perimeter_test"]

    assert "statistic" in data["angle_test"]
    assert "critical_value" in data["angle_test"]
    assert "reject_null" in data["angle_test"]

    assert set(data["security"]) == {
        "is_weak",
        "level",
        "patterns",
        "title",
        "explanation",
        "pattern_details",
    }
    assert isinstance(data["security"]["is_weak"], bool)
    assert data["security"]["level"] in {"Alta", "Media", "Baja"}

def test_analysis_endpoint_exposes_no_rejection_for_reference_random_case():
request = valid_request()
request["points"] = [
{"x": 214, "y": 173},
{"x": 843, "y": 921},
{"x": 1472, "y": 284},
{"x": 1165, "y": 735},
{"x": 521, "y": 492},
]

    response = client.post("/api/v1/analysis", json=request)

    assert response.status_code == 200
    result = response.json()

    assert result["perimeter_test"]["reject_null"] is False
    assert result["angle_test"]["reject_null"] is False
    assert result["security"]["is_weak"] is False
    assert result["security"]["patterns"] == []
    assert result["security"]["pattern_details"] == []

def test_analysis_combines_multiple_methods_and_deduplicates_pattern_sources():
request = valid_request()
request["points"] = [
{"x": 120, "y": 120},
{"x": 150, "y": 130},
{"x": 140, "y": 150},
{"x": 130, "y": 160},
{"x": 160, "y": 180},
]
request["methods"] = [
"delaunay_statistical",
"mean_distance_convex_hull",
]

    response = client.post("/api/v1/analysis", json=request)

    assert response.status_code == 200
    security = response.json()["security"]
    assert security["is_weak"] is True
    assert security["patterns"] == ["Patrón agrupado"]
    assert security["pattern_details"] == [
        {
            "pattern_id": "clustered",
            "methods": ["delaunay_statistical", "mean_distance_convex_hull"],
        }
    ]

def test_analysis_endpoint_rejects_less_than_five_points():
request = valid_request()
request["points"] = request["points"][:4]

    response = client.post(
        "/api/v1/analysis",
        json=request,
    )

    assert response.status_code == 422

def test_analysis_endpoint_rejects_point_outside_image():
request = valid_request()
request["points"][0] = {
"x": 2000,
"y": 100,
}

    response = client.post(
        "/api/v1/analysis",
        json=request,
    )

    assert response.status_code == 422

def test_analysis_endpoint_rejects_invalid_alpha():
request = valid_request()
request["alpha"] = 1.5

    response = client.post(
        "/api/v1/analysis",
        json=request,
    )

    assert response.status_code == 422

def test_angle_test_is_reported_as_not_applicable_for_800x480():
request = valid_request()
request["image_width"] = 800
request["image_height"] = 480
request["points"] = [
{"x": 80, "y": 80}, {"x": 400, "y": 80},
{"x": 400, "y": 400}, {"x": 80, "y": 400},
{"x": 240, "y": 240},
]
response = client.post("/api/v1/analysis", json=request)
assert response.status_code == 200
assert response.json()["angle_test"]["applicable"] is False
assert response.json()["angle_test"]["reject_null"] is False

def test_analysis_rejects_uncalibrated_image_size():
request = valid_request()
request["image_width"] = 900
request["image_height"] = 600
response = client.post("/api/v1/analysis", json=request)
assert response.status_code == 422

def test_convex_hull_response_marks_delaunay_metrics_not_applicable():
points = [
{"x": 100, "y": 100},
{"x": 500, "y": 100},
{"x": 500, "y": 500},
{"x": 100, "y": 500},
{"x": 300, "y": 300},
]
response = client.post(
"/api/v1/analysis",
json={
"points": points,
"image_width": 1920,
"image_height": 1080,
"method": "mean_distance_convex_hull",
},
)
assert response.status_code == 200
data = response.json()
assert data["average_perimeter"] is None
assert data["average_max_angle"] is None
assert data["perimeter_test"]["applicable"] is False
assert data["perimeter_test"]["statistic"] is None
assert data["angle_test"]["applicable"] is False
assert data["angle_test"]["average_max_angle"] is None

================================================
FILE: tests/integration/api/test_analysis_error_handling.py
================================================
import pytest
from fastapi.testclient import TestClient

from app.main import app

@pytest.fixture
def client():
return TestClient(app)

class TestAnalysisErrorHandling:
"""Test error handling in the analysis API."""

    def test_duplicate_points_returns_422_with_error_details(self, client):
        """Test that duplicate points returns a 422 error with error details."""
        request_data = {
            "points": [
                {"x": 100, "y": 100},
                {"x": 100, "y": 100},  # Duplicate
                {"x": 500, "y": 100},
                {"x": 500, "y": 500},
                {"x": 100, "y": 500},
            ],
            "image_width": 1920,
            "image_height": 1080,
            "alpha": 0.05,
            "method": "delaunay_statistical",
        }

        response = client.post("/api/v1/analysis", json=request_data)

        assert response.status_code == 422
        data = response.json()
        assert data["error"] == "Request Validation Error"
        assert len(data["errors"]) == 1
        assert data["errors"][0]["field"] == "body"
        assert "Duplicate points found at indices" in data["errors"][0]["message"]
        assert "input" not in data

    def test_insufficient_points_returns_422(self, client):
        """Test that insufficient points returns a 422 error."""
        request_data = {
            "points": [
                {"x": 100, "y": 100},
                {"x": 500, "y": 100},
                {"x": 500, "y": 500},
                {"x": 100, "y": 500},
            ],
            "image_width": 1920,
            "image_height": 1080,
            "alpha": 0.05,
            "method": "delaunay_statistical",
        }

        response = client.post("/api/v1/analysis", json=request_data)

        assert response.status_code == 422
        data = response.json()
        assert data["error"] == "Request Validation Error"
        assert len(data["errors"]) == 1

    def test_points_outside_image_bounds_return_422(self, client):
        """Test that points outside image bounds return a 422 error."""
        request_data = {
            "points": [
                {"x": 100, "y": 100},
                {"x": 5000, "y": 100},  # Outside image width
                {"x": 500, "y": 500},
                {"x": 100, "y": 500},
                {"x": 300, "y": 300},
            ],
            "image_width": 1920,
            "image_height": 1080,
            "alpha": 0.05,
            "method": "delaunay_statistical",
        }

        response = client.post("/api/v1/analysis", json=request_data)

        assert response.status_code == 422
        data = response.json()
        assert data["error"] == "Request Validation Error"
        assert len(data["errors"]) == 1
        assert "outside the image" in data["errors"][0]["message"]

    def test_valid_request_succeeds(self, client):
        """Test that a valid request succeeds."""
        request_data = {
            "points": [
                {"x": 100, "y": 100},
                {"x": 500, "y": 100},
                {"x": 500, "y": 500},
                {"x": 100, "y": 500},
                {"x": 300, "y": 300},
            ],
            "image_width": 1920,
            "image_height": 1080,
            "alpha": 0.05,
            "method": "delaunay_statistical",
        }

        response = client.post("/api/v1/analysis", json=request_data)

        assert response.status_code == 200
        data = response.json()
        assert "points" in data
        assert len(data["points"]) == 5
        assert "security" in data

    def test_collinear_points_return_400_with_detailed_error(self, client):
        """Test that collinear points return a 400 error with detailed validation info."""
        request_data = {
            "points": [
                {"x": 0, "y": 0},
                {"x": 100, "y": 100},
                {"x": 200, "y": 200},
                {"x": 300, "y": 300},
                {"x": 400, "y": 400},
            ],
            "image_width": 1920,
            "image_height": 1080,
            "alpha": 0.05,
            "method": "delaunay_statistical",
        }

        response = client.post("/api/v1/analysis", json=request_data)

        # Collinear points will be caught by the business logic
        # and return a 400 error via the custom exception handler
        assert response.status_code == 400
        data = response.json()
        assert "error" in data
        assert "Validation Error" in data.get("error", "")
        assert "type" in data
        assert data["type"] == "collinear_points"

================================================
FILE: tests/integration/api/test_auth.py
================================================
from collections.abc import Iterator

import pytest
import jwt
from fastapi.testclient import TestClient
from pydantic import ValidationError
from sqlalchemy import select
from sqlalchemy.orm import Session, sessionmaker
from sqlalchemy.pool import StaticPool
from sqlalchemy import create_engine

from app.api.routes.auth import get_auth_service
from app.api.schemas.auth import GraphicalPointInput
from app.application.auth.service import AuthService
from app.application.passpoints.method import Passpoints
from app.infrastructure.database.base import Base
from app.infrastructure.database.models.graphical_password import GraphicalPassword
from app.infrastructure.database.models.registration import (
RegistrationAttempt,
RegistrationDraft,
)
from app.infrastructure.database.models.user import User
from app.main import app

GRAPHICAL_POINTS = [
{"x": 214, "y": 173},
{"x": 843, "y": 921},
{"x": 1472, "y": 284},
{"x": 1165, "y": 735},
{"x": 521, "y": 492},
]

@pytest.fixture
def client_and_session() -> Iterator[tuple[TestClient, sessionmaker[Session]]]:
engine = create_engine(
"sqlite://",
connect_args={"check_same_thread": False},
poolclass=StaticPool,
)
Base.metadata.create_all(
engine,
tables=[
User.__table__,
GraphicalPassword.__table__,
RegistrationDraft.__table__,
RegistrationAttempt.__table__,
],
)
factory = sessionmaker(bind=engine, expire_on_commit=False)

    def provide_auth_service() -> Iterator[AuthService]:
        with factory() as session:
            yield AuthService(session, token_secret="t" * 32)

    app.dependency_overrides[get_auth_service] = provide_auth_service
    try:
        with TestClient(app) as client:
            yield client, factory
    finally:
        app.dependency_overrides.pop(get_auth_service, None)
        engine.dispose()

def register_payload(\*\*overrides: object) -> dict[str, object]:
payload: dict[str, object] = {
"username": "alice",
"email": "alice@example.test",
"image_id": "image-001",
"image_width": 1920,
"image_height": 1080,
"points": GRAPHICAL_POINTS,
"confirmation_points": [GRAPHICAL_POINTS, GRAPHICAL_POINTS],
}
payload.update(overrides)
return payload

def login_payload(\*\*overrides: object) -> dict[str, object]:
payload = register_payload()
payload.pop("username")
payload.pop("confirmation_points")
payload.update(overrides)
return payload

def test_register_persists_user_and_graphical_password_without_secrets(
client_and_session: tuple[TestClient, sessionmaker[Session]],
) -> None:
client, factory = client_and_session

    response = client.post("/auth/register", json=register_payload())

    assert response.status_code == 201
    body = response.json()
    assert body["completed"] is True
    assert body["user"]["username"] == "alice"
    assert body["user"]["email"] == "alice@example.test"
    assert body["access_token"]
    assert "verifier" not in response.text
    with factory() as session:
        user = session.scalar(select(User).where(User.username == "alice"))
        assert user is not None
        assert user.password_hash != "alice@example.test"
        assert user.password_hash.startswith("$argon2id$")
        graphical_passwords = session.scalars(
            select(GraphicalPassword).where(GraphicalPassword.user_id == user.id)
        ).all()
        assert len(graphical_passwords) == 1
        assert graphical_passwords[0].image_id == "image-001"
        assert graphical_passwords[0].verifier.startswith("$argon2id$")
        assert graphical_passwords[0].user_id == user.id

def test*register_uses_passpoints_credential_creation(
client_and_session: tuple[TestClient, sessionmaker[Session]],
monkeypatch: pytest.MonkeyPatch,
) -> None:
client, * = client_and_session
calls = []
original = Passpoints.create_credential

    def create_credential(image_id, width, height, points, tolerance_radius=None):
        calls.append((image_id, width, height, points, tolerance_radius))
        return original(image_id, width, height, points, tolerance_radius)

    monkeypatch.setattr(Passpoints, "create_credential", create_credential)

    response = client.post("/auth/register", json=register_payload())

    assert response.status_code == 201
    assert len(calls) == 2
    assert calls[0][:3] == ("image-001", 1920, 1080)

def test*register_rejects_duplicate_username(
client_and_session: tuple[TestClient, sessionmaker[Session]],
) -> None:
client, * = client_and_session
assert client.post("/auth/register", json=register_payload()).status_code == 201

    response = client.post("/auth/register", json=register_payload())

    assert response.status_code == 409
    assert response.json() == {"detail": "Username or email already registered."}

def test_register_rejects_weak_graphical_pattern(
client_and_session: tuple[TestClient, sessionmaker[Session]],
) -> None:
client, factory = client_and_session
grouped = [
{"x": 100, "y": 100},
{"x": 140, "y": 100},
{"x": 140, "y": 140},
{"x": 100, "y": 140},
{"x": 120, "y": 120},
]

    response = client.post(
        "/auth/register", json=register_payload(points=grouped)
    )

    assert response.status_code == 422
    with factory() as session:
        assert session.scalar(select(User)) is None
        assert session.scalar(select(GraphicalPassword)) is None

def test*register_rejects_points_with_overlapping_tolerance_areas(
client_and_session: tuple[TestClient, sessionmaker[Session]],
) -> None:
client, * = client_and_session
points = [dict(point) for point in GRAPHICAL_POINTS]
points[1] = {"x": 215, "y": 174}

    response = client.post("/auth/register", json=register_payload(points=points))

    assert response.status_code == 422

@pytest.mark.parametrize(
"overrides",
[
{"username": "a"},
{"email": "not-an-email"},
{"password": "short"},
{"points": GRAPHICAL*POINTS[:4]},
{"points": [GRAPHICAL_POINTS[0]] \* 5},
{"unexpected": "field"},
],
)
def test_register_rejects_invalid_data(
client_and_session: tuple[TestClient, sessionmaker[Session]],
overrides: dict[str, object],
) -> None:
client, * = client_and_session

    response = client.post("/auth/register", json=register_payload(**overrides))

    assert response.status_code == 422

def test_graphical_point_schema_rejects_non_finite_coordinates() -> None:
with pytest.raises(ValidationError):
GraphicalPointInput(x=float("nan"), y=0.1)

def test*login_returns_bearer_token_without_stored_secrets(
client_and_session: tuple[TestClient, sessionmaker[Session]],
) -> None:
client, * = client_and_session
client.post("/auth/register", json=register_payload())

    response = client.post("/auth/login", json=login_payload())

    assert response.status_code == 200
    data = response.json()
    assert data["token_type"] == "bearer"
    assert data["expires_in"] > 0
    assert data["user"]["username"] == "alice"
    assert "password" not in response.text
    assert "verifier" not in response.text
    assert "password_hash" not in response.text
    claims = jwt.decode(
        data["access_token"], "t" * 32, algorithms=["HS256"]
    )
    assert claims["sub"] == data["user"]["id"]
    assert claims["username"] == "alice"

def test*login_uses_passpoints_verification(
client_and_session: tuple[TestClient, sessionmaker[Session]],
monkeypatch: pytest.MonkeyPatch,
) -> None:
client, * = client_and_session
client.post("/auth/register", json=register_payload())
calls = []
original = Passpoints.verify_credential

    def verify_credential(
        image_id,
        width,
        height,
        points,
        verifier,
        encrypted_points,
        tolerance_radius,
        encryption_secret,
    ):
        calls.append((image_id, width, height))
        return original(
            image_id,
            width,
            height,
            points,
            verifier,
            encrypted_points,
            tolerance_radius,
            encryption_secret,
        )

    monkeypatch.setattr(Passpoints, "verify_credential", verify_credential)

    response = client.post("/auth/login", json=login_payload())

    assert response.status_code == 200
    assert calls == [("image-001", 1920, 1080)]

@pytest.mark.parametrize(
"overrides",
[
{"email": "unknown@example.test"},
{
"points": [
{"x": 250, "y": 200},
\*GRAPHICAL*POINTS[1:],
]
},
],
)
def test_login_rejects_invalid_credentials(
client_and_session: tuple[TestClient, sessionmaker[Session]],
overrides: dict[str, object],
) -> None:
client, * = client_and_session
client.post("/auth/register", json=register_payload())

    response = client.post("/auth/login", json=login_payload(**overrides))

    assert response.status_code == 401
    assert response.json() == {"detail": "Invalid credentials."}

def test_login_rejects_inactive_user(
client_and_session: tuple[TestClient, sessionmaker[Session]],
) -> None:
client, factory = client_and_session
client.post("/auth/register", json=register_payload())
with factory() as session:
user = session.scalar(select(User).where(User.username == "alice"))
assert user is not None
user.is_active = False
session.commit()

    response = client.post("/auth/login", json=login_payload())

    assert response.status_code == 401
    assert response.json() == {"detail": "Invalid credentials."}

def test*login_rejects_different_image(
client_and_session: tuple[TestClient, sessionmaker[Session]],
) -> None:
client, * = client_and_session
client.post("/auth/register", json=register_payload())

    response = client.post(
        "/auth/login", json=login_payload(image_id="different-image")
    )

    assert response.status_code == 401
    assert response.json() == {"detail": "Invalid credentials."}

================================================
FILE: tests/integration/api/test_auth_graphical_only.py
================================================
from collections.abc import Iterator

import jwt
import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine, select
from sqlalchemy.orm import Session, sessionmaker
from sqlalchemy.pool import StaticPool

from app.api.routes.auth import get_auth_service
from app.application.auth.service import AuthService
from app.infrastructure.database.base import Base
from app.infrastructure.database.models.graphical_password import GraphicalPassword
from app.infrastructure.database.models.registration import (
RegistrationAttempt,
RegistrationDraft,
)
from app.infrastructure.database.models.user import User
from app.main import app

POINTS = [
{"x": 214, "y": 173},
{"x": 843, "y": 921},
{"x": 1472, "y": 284},
{"x": 1165, "y": 735},
{"x": 521, "y": 492},
]

@pytest.fixture
def auth_client() -> Iterator[tuple[TestClient, sessionmaker[Session]]]:
engine = create_engine(
"sqlite://",
connect_args={"check_same_thread": False},
poolclass=StaticPool,
)
Base.metadata.create_all(
engine,
tables=[
User.__table__,
GraphicalPassword.__table__,
RegistrationDraft.__table__,
RegistrationAttempt.__table__,
],
)
factory = sessionmaker(bind=engine, expire_on_commit=False)

    def provide_service() -> Iterator[AuthService]:
        with factory() as session:
            yield AuthService(session, token_secret="test-token-secret-" * 3)

    app.dependency_overrides[get_auth_service] = provide_service
    try:
        with TestClient(app) as client:
            yield client, factory
    finally:
        app.dependency_overrides.pop(get_auth_service, None)
        engine.dispose()

def payload(\*\*overrides: object) -> dict[str, object]:
data: dict[str, object] = {
"username": "demo.user",
"email": "demo@example.test",
"image_id": "botanical-garden",
"image_width": 1920,
"image_height": 1080,
"points": POINTS,
"confirmation_points": [POINTS, POINTS],
}
data.update(overrides)
return data

def login_payload(\*\*overrides: object) -> dict[str, object]:
data = payload()
data.pop("username")
data.pop("confirmation_points")
data.update(overrides)
return data

def test_registration_is_graphical_only_and_returns_authenticated_session(
auth_client: tuple[TestClient, sessionmaker[Session]],
) -> None:
client, factory = auth_client

    response = client.post(
        "/auth/register",
        json={**payload(), "confirmation_points": [POINTS, POINTS]},
    )

    assert response.status_code == 201
    body = response.json()
    assert body["user"]["username"] == "demo.user"
    assert body["user"]["email"] == "demo@example.test"
    assert body["access_token"]
    assert "password" not in response.text
    assert "verifier" not in response.text
    claims = jwt.decode(
        body["access_token"], "test-token-secret-" * 3, algorithms=["HS256"]
    )
    assert claims["sub"] == body["user"]["id"]
    with factory() as session:
        user = session.scalar(select(User).where(User.email == "demo@example.test"))
        assert user is not None
        assert user.password_hash is not None
        assert user.password_hash.startswith("$argon2id$")
        assert user.graphical_password_repetition_count == 2
        assert user.graphical_password_verified is True
        credential = session.scalar(
            select(GraphicalPassword).where(GraphicalPassword.user_id == user.id)
        )
        assert credential is not None
        assert credential.image_id == "botanical-garden"
        assert credential.tolerance_mode == "adaptive"
        assert credential.verifier.startswith("$argon2id$")
        assert user.password_hash == credential.verifier

def test_registration_adapts_and_persists_tolerance_for_login(
auth_client: tuple[TestClient, sessionmaker[Session]],
) -> None:
client, factory = auth_client
confirmations = [
[{"x": point["x"] + 16, "y": point["y"]} for point in POINTS],
[{"x": point["x"] + 20, "y": point["y"]} for point in POINTS],
]

    response = client.post(
        "/auth/register",
        json={**payload(), "confirmation_points": confirmations},
    )

    assert response.status_code == 201
    with factory() as session:
        credential = session.scalar(select(GraphicalPassword))
        assert credential is not None
        assert credential.tolerance_radius == 22

    login = client.post(
        "/auth/login",
        json=login_payload(
            points=[
                {"x": point["x"] + 21, "y": point["y"]}
                for point in POINTS
            ]
        ),
    )
    assert login.status_code == 200

def test_manual_tolerance_is_used_through_staged_registration(
auth_client: tuple[TestClient, sessionmaker[Session]],
) -> None:
client, factory = auth_client
registration_payload = payload()
registration_payload.pop("confirmation_points")
registration_payload.update(
repetition_count=3,
tolerance_mode="manual",
tolerance_radius=25,
)

    response = client.post("/auth/register", json=registration_payload)
    assert response.status_code == 201
    registration_id = response.json()["registration_id"]

    for offset in (16, 20):
        confirmation = [
            {"x": point["x"] + offset, "y": point["y"]} for point in POINTS
        ]
        response = client.post(
            f"/auth/register/{registration_id}/repetitions",
            json={"points": confirmation},
        )
        assert response.status_code == 200

    with factory() as session:
        credential = session.scalar(select(GraphicalPassword))
        assert credential is not None
        assert credential.tolerance_mode == "manual"
        assert credential.tolerance_radius == 25

    accepted_login = client.post(
        "/auth/login",
        json=login_payload(
            points=[
                {"x": point["x"] + 25, "y": point["y"]} for point in POINTS
            ]
        ),
    )
    rejected_login = client.post(
        "/auth/login",
        json=login_payload(
            points=[
                {"x": point["x"] + 26, "y": point["y"]} for point in POINTS
            ]
        ),
    )
    assert accepted_login.status_code == 200
    assert rejected_login.status_code == 401

def test*registration_rejects_non_matching_confirmation_attempts(
auth_client: tuple[TestClient, sessionmaker[Session]],
) -> None:
client, * = auth_client

    mismatched_payload = payload()
    mismatched_payload["confirmation_points"] = [
        POINTS,
        [
            {"x": 10, "y": 10},
            {"x": 20, "y": 20},
            {"x": 30, "y": 30},
            {"x": 40, "y": 40},
            {"x": 50, "y": 50},
        ],
    ]

    response = client.post("/auth/register", json=mismatched_payload)

    assert response.status_code == 422
    assert response.json()["detail"] == "The graphical password must be repeated consistently two more times."

def test*login_uses_email_and_graphical_credential(
auth_client: tuple[TestClient, sessionmaker[Session]],
) -> None:
client, * = auth_client
client.post("/auth/register", json=payload())

    response = client.post(
        "/auth/login", json=login_payload(email="DEMO@example.test")
    )

    assert response.status_code == 200
    assert response.json()["user"]["email"] == "demo@example.test"
    assert response.json()["token_type"] == "bearer"

def test_login_backfills_hash_for_existing_graphical_account(
auth_client: tuple[TestClient, sessionmaker[Session]],
) -> None:
client, factory = auth_client
client.post("/auth/register", json=payload())
with factory() as session:
user = session.scalar(select(User).where(User.email == "demo@example.test"))
assert user is not None
user.password_hash = None
session.commit()

    response = client.post("/auth/login", json=login_payload())

    assert response.status_code == 200
    with factory() as session:
        user = session.scalar(select(User).where(User.email == "demo@example.test"))
        credential = session.scalar(select(GraphicalPassword))
        assert user is not None
        assert credential is not None
        assert user.password_hash == credential.verifier

@pytest.mark.parametrize(
"overrides",
[
{"email": "unknown@example.test"},
{"image*id": "different-image"},
{
"points": [
{"x": 400, "y": 350},
\*POINTS[1:],
]
},
],
)
def test_login_rejects_unknown_or_mismatched_graphical_credential(
auth_client: tuple[TestClient, sessionmaker[Session]],
overrides: dict[str, object],
) -> None:
client, * = auth_client
client.post("/auth/register", json=payload())

    response = client.post("/auth/login", json=login_payload(**overrides))

    assert response.status_code == 401
    assert response.json() == {"detail": "Invalid credentials."}

def test*registration_rejects_weak_selection_and_duplicate_identity(
auth_client: tuple[TestClient, sessionmaker[Session]],
) -> None:
client, * = auth_client
grouped_points = [
{"x": 100, "y": 100},
{"x": 140, "y": 100},
{"x": 140, "y": 140},
{"x": 100, "y": 140},
{"x": 120, "y": 120},
]

    weak = client.post("/auth/register", json=payload(points=grouped_points))
    assert weak.status_code == 422

    assert client.post("/auth/register", json=payload()).status_code == 201
    duplicate = client.post(
        "/auth/register", json=payload(username="other.user")
    )
    assert duplicate.status_code == 409

================================================
FILE: tests/integration/api/test_auth_image_options.py
================================================
from collections.abc import Iterator

import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import Session, sessionmaker
from sqlalchemy.pool import StaticPool

from app.api.routes.auth import get_auth_service
from app.application.auth.service import AuthService
from app.infrastructure.database.base import Base
from app.infrastructure.database.models.graphical_password import GraphicalPassword
from app.infrastructure.database.models.registration import (
RegistrationAttempt,
RegistrationDraft,
)
from app.infrastructure.database.models.user import User
from app.main import app

IMAGE_IDS = [
"coast-sunset",
"botanical-garden",
"terracotta-house",
"desert-palms",
"island-shore",
"mountain-lake",
"forest-trail",
"city-night",
"coral-reef",
"snow-cabin",
"autumn-park",
"lavender-field",
"waterfall",
"lighthouse",
"red-canyon",
"night-sky",
"vineyard",
"bamboo-grove",
"harbor",
"meadow",
"city-canal",
]
POINTS = [
{"x": 214, "y": 173},
{"x": 843, "y": 921},
{"x": 1472, "y": 284},
{"x": 1165, "y": 735},
{"x": 521, "y": 492},
]

@pytest.fixture
def auth_client() -> Iterator[tuple[TestClient, sessionmaker[Session]]]:
engine = create_engine(
"sqlite://",
connect_args={"check_same_thread": False},
poolclass=StaticPool,
)
Base.metadata.create_all(
engine,
tables=[
User.__table__,
GraphicalPassword.__table__,
RegistrationDraft.__table__,
RegistrationAttempt.__table__,
],
)
factory = sessionmaker(bind=engine, expire_on_commit=False)

    def provide_service() -> Iterator[AuthService]:
        with factory() as session:
            yield AuthService(session, token_secret="test-token-secret-" * 3)

    app.dependency_overrides[get_auth_service] = provide_service
    try:
        with TestClient(app) as client:
            yield client, factory
    finally:
        app.dependency_overrides.pop(get_auth_service, None)
        engine.dispose()

def register*complete(client: TestClient, payload: dict[str, object]):
start = client.post(
"/auth/register",
json={\*\*payload, "repetition_count": 3},
)
assert start.status_code == 201
registration_id = start.json()["registration_id"]
response = None
for * in range(2):
response = client.post(
f"/auth/register/{registration_id}/repetitions",
json={"points": POINTS},
)
assert response is not None
return response

def test*login_options_include_registered_image_and_preserve_authentication(
auth_client: tuple[TestClient, sessionmaker[Session]],
) -> None:
client, * = auth_client
registration = register_complete(
client,
{
"username": "image.user",
"email": "image@example.test",
"image_id": "botanical-garden",
"image_width": 1920,
"image_height": 1080,
"points": POINTS,
},
)
assert registration.json()["completed"] is True

    options_response = client.post(
        "/auth/login-images",
        json={
            "email": "IMAGE@example.test",
            "image_ids": IMAGE_IDS,
        },
    )

    assert options_response.status_code == 200
    image_ids = options_response.json()["image_ids"]
    assert len(image_ids) == 3
    assert len(set(image_ids)) == 3
    assert "botanical-garden" in image_ids

    login = client.post(
        "/auth/login",
        json={
            "email": "image@example.test",
            "image_id": "botanical-garden",
            "image_width": 1920,
            "image_height": 1080,
            "points": POINTS,
        },
    )
    assert login.status_code == 200

def test*login_options_for_unknown_email_still_return_three_images(
auth_client: tuple[TestClient, sessionmaker[Session]],
) -> None:
client, * = auth_client
response = client.post(
"/auth/login-images",
json={
"email": "unknown@example.test",
"image_ids": IMAGE_IDS,
},
)

    assert response.status_code == 200
    image_ids = response.json()["image_ids"]
    assert len(image_ids) == 3
    assert len(set(image_ids)) == 3
    assert set(image_ids) <= set(IMAGE_IDS)

def test*login_options_reject_insufficient_catalog(
auth_client: tuple[TestClient, sessionmaker[Session]],
) -> None:
client, * = auth_client
response = client.post(
"/auth/login-images",
json={
"email": "unknown@example.test",
"image_ids": ["only-one", "only-two"],
},
)

    assert response.status_code == 422

def test*login_options_do_not_substitute_missing_registered_image(
auth_client: tuple[TestClient, sessionmaker[Session]],
) -> None:
client, * = auth_client
register_complete(
client,
{
"username": "image.user",
"email": "image@example.test",
"image_id": "retired-image",
"image_width": 1920,
"image_height": 1080,
"points": POINTS,
},
)
response = client.post(
"/auth/login-images",
json={
"email": "image@example.test",
"image_ids": IMAGE_IDS,
},
)

    assert response.status_code == 409
    assert response.json()["detail"] == (
        "The registered image is unavailable in the current catalog."
    )

================================================
FILE: tests/integration/api/test_reference_patterns.py
================================================
import json
from pathlib import Path

from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)

EXPECTED_PATTERNS = {
"clustered_1": "Patrón agrupado",
"regular_1": "Patrón regular",
"line_1": "Patrón Line",
"diagonal_1": "Patrón Diag",
}

PATTERNS_FILE = (
Path(**file**).resolve().parents[3]
/ "test_data"
/ "patterns"
/ "reference_patterns.json"
)

def load_cases():
with PATTERNS_FILE.open("r", encoding="utf-8") as file:
return json.load(file)

def test_reference_patterns_are_analyzable():
data = load_cases()

    for case in data["cases"]:
        response = client.post(
            "/api/v1/analysis",
            json={
                "image_width": data["image_width"],
                "image_height": data["image_height"],
                "alpha": data["alpha"],
                "points": case["points"],
            },
        )

        assert response.status_code == 200, (
            f"El caso '{case['name']}' no pudo analizarse: "
            f"{response.text}"
        )

        result = response.json()
        security = result["security"]

        assert security["is_weak"] == case["expected_weak"]

        expected_pattern = case.get(
            "expected_pattern",
            EXPECTED_PATTERNS.get(case["name"]),
        )

        if expected_pattern is not None:
            assert expected_pattern in security["patterns"], (
                f"El caso '{case['name']}' debía incluir el patrón "
                f"'{expected_pattern}', pero recibió "
                f"{security['patterns']}"
            )

        print(f"\n{'=' * 50}")
        print(f"CASO: {case['name']}")
        print(f"DESCRIPCIÓN: {case['description']}")
        print(f"IS_WEAK: {security['is_weak']}")
        print(f"NIVEL: {security['level']}")
        print(f"PATRONES: {security['patterns']}")
        print(f"TÍTULO: {security['title']}")
        print(f"EXPLICACIÓN: {security['explanation']}")
        print(
            f"PERÍMETROS: "
            f"{result['perimeter_test']['reject_null']}"
        )
        print(
            f"ÁNGULOS: "
            f"{result['angle_test']['reject_null']}"
        )

================================================
FILE: tests/integration/application/**init**.py
================================================
[Empty file]

================================================
FILE: tests/integration/application/test_analysis.py
================================================
from app.domain.point import Point
from app.application.analysis.service import AnalysisService

def test_analysis_service_supports_all_configured_image_sizes():
points = [
Point(100, 100),
Point(500, 100),
Point(500, 500),
Point(100, 500),
Point(300, 300),
]

    for width, height in ((800, 480), (1366, 768), (1920, 1080)):
    	result = AnalysisService().analyze(points, width, height)

    	assert result.perimeter_test.alpha == 0.05
    	assert result.average_perimeter > 0

================================================
FILE: tests/integration/database/conftest.py
================================================
import os
from collections.abc import Iterator

import pytest
from alembic import command
from alembic.config import Config
from sqlalchemy import create_engine
from sqlalchemy.orm import Session, sessionmaker

@pytest.fixture(scope="session")
def database_url() -> str:
database_url = os.getenv("DATABASE_URL")
if not database_url:
raise RuntimeError(
"Los tests de persistencia requieren DATABASE_URL. "
"Configura PostgreSQL y exporta esa variable antes de ejecutarlos."
)
return database_url

@pytest.fixture(scope="session")
def database(database_url: str) -> Iterator[sessionmaker[Session]]:
alembic_config = Config("alembic.ini")
alembic_config.set_main_option("sqlalchemy.url", database_url)
command.upgrade(alembic_config, "head")

    engine = create_engine(database_url, pool_pre_ping=True)
    factory = sessionmaker(bind=engine, expire_on_commit=False)
    try:
        yield factory
    finally:
        engine.dispose()
        command.downgrade(alembic_config, "-1")

================================================
FILE: tests/integration/database/test_persistence.py
================================================
from datetime import datetime, timezone
from uuid import uuid4

import pytest
from sqlalchemy import inspect, select
from sqlalchemy.exc import IntegrityError

from app.infrastructure.database.models import (
Attempt,
GraphicalPassword,
StudySession,
User,
)

def new_user() -> User:
return User(
username=f"user-{uuid4().hex}",
password_hash="future-account-password-hash",
)

def test_alembic_creates_expected_tables(database):
session = database()
try:
table_names = set(inspect(session.bind).get_table_names())
assert {
"users",
"graphical_passwords",
"study_sessions",
"attempts",
"registration_drafts",
"registration_attempts",
"alembic_version",
}.issubset(table_names)
finally:
session.close()

def test_connection_and_user_insertion(database):
user = new_user()
session = database()
try:
session.add(user)
session.commit()
stored_user = session.scalar(select(User).where(User.id == user.id))
assert stored_user is not None
assert stored_user.username == user.username
finally:
session.close()

def test_username_is_unique(database):
username = f"unique-{uuid4().hex}"
session = database()
try:
session.add_all(
[
User(username=username, password_hash="hash-a"),
User(username=username, password_hash="hash-b"),
]
)
with pytest.raises(IntegrityError):
session.commit()
session.rollback()
finally:
session.close()

def test_user_has_graphical_password(database):
user = new_user()
graphical_password = GraphicalPassword(
user=user,
image_id="image-001",
verifier="future-verifier-value",
)
session = database()
try:
session.add(user)
session.commit()
session.refresh(user)
assert user.graphical_passwords == [graphical_password]
assert graphical_password.user_id == user.id
finally:
session.close()

def test_user_has_study_session(database):
user = new_user()
study_session = StudySession(
user=user,
started_at=datetime.now(timezone.utc),
)
session = database()
try:
session.add(user)
session.commit()
session.refresh(user)
assert user.study_sessions == [study_session]
assert study_session.user_id == user.id
finally:
session.close()

def test_study_session_has_attempts(database):
study_session = StudySession(started_at=datetime.now(timezone.utc))
attempt = Attempt(
study_session=study_session,
duration_ms=1200,
accepted=True,
weak=False,
detected_patterns=["regular"],
)
session = database()
try:
session.add(study_session)
session.commit()
session.refresh(study_session)
assert study_session.attempts == [attempt]
assert attempt.study_session_id == study_session.id
finally:
session.close()

def test_transaction_rollback_discards_user(database):
user = new_user()
session = database()
try:
session.add(user)
session.flush()
user_id = user.id
session.rollback()
assert session.get(User, user_id) is None
finally:
session.close()

================================================
FILE: tests/performance/**init**.py
================================================
[Empty file]

================================================
FILE: tests/performance/test_analysis_performance.py
================================================
from time import perf_counter

from app.domain.point import Point
from app.application.analysis.service import AnalysisService

def test_repeated_analysis_completes_in_reasonable_time():
points = [
Point(100, 100),
Point(500, 100),
Point(500, 500),
Point(100, 500),
Point(300, 300),
]
service = AnalysisService()

    started = perf_counter()
    results = [
    	service.analyze(points, 1920, 1080)
    	for _ in range(100)
    ]
    elapsed = perf_counter() - started

    assert len(results) == 100
    assert all(result.average_perimeter > 0 for result in results)
    assert elapsed < 5.0

================================================
FILE: tests/unit/**init**.py
================================================
[Empty file]

================================================
FILE: tests/unit/test_home_translations.py
================================================
from pathlib import Path

HOME_HTML = Path(**file**).resolve().parents[2] / "frontend" / "views" / "home.html"
ACCOUNT_HTML = Path(**file**).resolve().parents[2] / "frontend" / "views" / "account.html"
APP_JS = Path(**file**).resolve().parents[2] / "frontend" / "js" / "app.js"
AUTH_JS = Path(**file**).resolve().parents[2] / "frontend" / "js" / "auth.js"

def test_home_education_articles_are_i18n_ready() -> None:
html = HOME_HTML.read_text(encoding="utf-8")

    assert 'data-i18n="homeConceptTitle"' in html
    assert 'data-i18n="homeConceptText"' in html
    assert 'data-i18n="homeSequenceTitle"' in html
    assert 'data-i18n="homeSequenceText"' in html
    assert 'data-i18n="homeAnalysisTitle"' in html
    assert 'data-i18n="homeAnalysisText"' in html

def test_logged_user_name_is_preserved_on_language_switch() -> None:
account_html = ACCOUNT_HTML.read_text(encoding="utf-8")
auth_js = AUTH_JS.read_text(encoding="utf-8")
app_js = APP_JS.read_text(encoding="utf-8")

    trigger_segment = account_html.split('<strong id="account-trigger-name"', 1)[1]
    trigger_name_only = trigger_segment.split('><small', 1)[0]

    assert 'id="account-trigger-name"' in account_html
    assert 'data-i18n' not in trigger_name_only
    assert 'window.updateAccountUser(window.currentUserState.user);' in auth_js
    assert 'window.updateAccountUser(current.user);' in app_js

================================================
FILE: tests/unit/application/**init**.py
================================================
[Empty file]

================================================
FILE: tests/unit/application/test_analysis.py
================================================
import pytest

from app.domain.point import Point
from app.application.analysis.service import AnalysisService
from app.api.schemas.analysis_request import AnalysisRequest

def test_analysis_service_executes_complete_analysis():
points = [
Point(100, 100),
Point(500, 100),
Point(500, 500),
Point(100, 500),
Point(300, 300),
]

    result = AnalysisService().analyze(
        points=points,
        image_width=1920,
        image_height=1080,
        alpha=0.05,
    )

    assert len(result.triangulation.triangles) > 0
    assert result.method == "delaunay_statistical"

    assert result.average_perimeter > 0

    assert 0 < result.average_max_angle < 180

    assert result.perimeter_test.statistic == pytest.approx(
        result.perimeter_test.statistic
    )

    assert result.angle_test.statistic == pytest.approx(
        (
            result.average_max_angle - 111.8
        ) / 17.2
    )

def test_analysis_service_supports_mean_distance_convex_hull_method():
points = [
Point(100, 100),
Point(500, 100),
Point(500, 500),
Point(100, 500),
Point(300, 300),
]

    result = AnalysisService().analyze(
        points=points,
        image_width=1920,
        image_height=1080,
        alpha=0.05,
        method="mean_distance_convex_hull",
    )

    assert result.method == "mean_distance_convex_hull"
    assert result.security is not None
    assert result.security.patterns
    assert result.security.patterns[0].startswith("Patrón")
    assert "Se detectaron indicios estadísticos compatibles" in result.security.explanation

def test_analysis_request_accepts_one_or_multiple_methods():
payload = {
"points": [
{"x": 100, "y": 100},
{"x": 500, "y": 100},
{"x": 500, "y": 500},
{"x": 100, "y": 500},
{"x": 300, "y": 300},
],
"image_width": 1920,
"image_height": 1080,
"alpha": 0.05,
"methods": [
"delaunay_statistical",
"mean_distance_convex_hull",
],
}

    request = AnalysisRequest.model_validate(payload)

    assert request.methods == [
        "delaunay_statistical",
        "mean_distance_convex_hull",
    ]

def test_analysis_service_rejects_unregistered_method():
with pytest.raises(ValueError, match="Unsupported analysis method"):
AnalysisService().analyze(
points=[],
image_width=1920,
image_height=1080,
method="unimplemented_method",
)

================================================
FILE: tests/unit/application/test_auth_coordinate_tolerance.py
================================================
from collections.abc import Iterator

import pytest
from sqlalchemy import create_engine, select
from sqlalchemy.orm import Session, sessionmaker

from app.api.schemas.auth import RegisterRequest
from app.application.auth.service import (
AuthService,
InvalidAuthenticationError,
InvalidSelectionError,
)
from app.infrastructure.database.base import Base
from app.infrastructure.database.models.graphical_password import GraphicalPassword
from app.infrastructure.database.models.registration import (
RegistrationAttempt,
RegistrationDraft,
)
from app.infrastructure.database.models.user import User

IMAGE = "botanical-garden"
WIDTH = 1920
HEIGHT = 1080
SECRET = "auth-coordinate-test-secret-over-32-bytes"
POINTS = [
(432, 162),
(654, 367),
(1422, 799),
(1038, 583),
(462, 907),
]

@pytest.fixture
def auth_service() -> Iterator[tuple[AuthService, Session]]:
engine = create_engine("sqlite://")
Base.metadata.create_all(
engine,
tables=[
User.__table__,
GraphicalPassword.__table__,
RegistrationDraft.__table__,
RegistrationAttempt.__table__,
],
)
session_factory = sessionmaker(bind=engine, expire_on_commit=False)
session = session_factory()
try:
yield AuthService(session, token_secret=SECRET), session
finally:
session.close()
engine.dispose()

def test_tolerance_is_learned_from_confirmations_and_used_for_login(
auth_service: tuple[AuthService, Session],
) -> None:
service, session = auth_service
progress = service.start_registration(
"alice",
"alice@example.com",
IMAGE,
WIDTH,
HEIGHT,
POINTS,
)
repeated = [(x + 17, y) for x, y in POINTS]

    service.register_repetition(progress.registration_id, repeated)
    completed = service.register_repetition(progress.registration_id, repeated)

    assert completed.user is not None
    credential = session.scalar(select(GraphicalPassword))
    assert credential is not None
    assert credential.tolerance_radius == 19
    assert credential.tolerance_mode == "adaptive"
    assert credential.encrypted_points
    user, _, _ = service.login(
        "alice@example.com", IMAGE, WIDTH, HEIGHT, repeated
    )
    assert user.id == completed.user.id

    outside_radius = [(x + 20, y) for x, y in POINTS]
    with pytest.raises(InvalidAuthenticationError):
        service.login("alice@example.com", IMAGE, WIDTH, HEIGHT, outside_radius)

def test_registration_rejects_manual_tolerance_input() -> None:
with pytest.raises(ValueError):
RegisterRequest(
username="alice",
email="alice@example.com",
image_id=IMAGE,
image_width=WIDTH,
image_height=HEIGHT,
points=[{"x": x, "y": y} for x, y in POINTS],
tolerance_radius=30,
)

def test_manual_tolerance_requires_a_radius_between_five_and_thirty() -> None:
base = {
"username": "alice",
"email": "alice@example.com",
"image_id": IMAGE,
"image_width": WIDTH,
"image_height": HEIGHT,
"points": [{"x": x, "y": y} for x, y in POINTS],
"repetition_count": 3,
"tolerance_mode": "manual",
}

    with pytest.raises(ValueError, match="Manual tolerance requires a radius"):
        RegisterRequest(**base)

    for radius in (4, 31):
        with pytest.raises(ValueError):
            RegisterRequest(**base, tolerance_radius=radius)

def test_registration_requires_confirmation_or_staged_repetition() -> None:
with pytest.raises(ValueError, match="confirmation is required"):
RegisterRequest(
username="alice",
email="alice@example.com",
image_id=IMAGE,
image_width=WIDTH,
image_height=HEIGHT,
points=[{"x": x, "y": y} for x, y in POINTS],
)

def test_registration_schema_accepts_two_confirmation_sequences() -> None:
request = RegisterRequest(
username="alice",
email="alice@example.com",
image_id=IMAGE,
image_width=WIDTH,
image_height=HEIGHT,
points=[{"x": x, "y": y} for x, y in POINTS],
confirmation_points=[
[{"x": x + 5, "y": y} for x, y in POINTS],
[{"x": x + 8, "y": y} for x, y in POINTS],
],
)

    assert len(request.confirmation_points) == 2

def test_registration_schema_rejects_duplicate_confirmation_points() -> None:
with pytest.raises(ValueError):
RegisterRequest(
username="alice",
email="alice@example.com",
image_id=IMAGE,
image_width=WIDTH,
image_height=HEIGHT,
points=[{"x": x, "y": y} for x, y in POINTS],
confirmation_points=[
[{"x": 100, "y": 100}] \* 5,
[{"x": x, "y": y} for x, y in POINTS],
],
)

def test_immediate_registration_persists_calibrated_tolerance(
auth_service: tuple[AuthService, Session],
) -> None:
service, session = auth_service
confirmations = [
[(x + 16, y) for x, y in POINTS],
[(x + 20, y) for x, y in POINTS],
]

    completed = service.register_immediately(
        "alice",
        "alice@example.com",
        IMAGE,
        WIDTH,
        HEIGHT,
        POINTS,
        confirmations,
    )

    assert completed.user is not None
    credential = session.scalar(select(GraphicalPassword))
    assert credential is not None
    assert credential.tolerance_radius == 22
    user, _, _ = service.login(
        "alice@example.com",
        IMAGE,
        WIDTH,
        HEIGHT,
        [(x + 21, y) for x, y in POINTS],
    )
    assert user.id == completed.user.id

def test_immediate_manual_tolerance_is_persisted_without_adaptation(
auth_service: tuple[AuthService, Session],
) -> None:
service, session = auth_service
confirmations = [
[(x + 16, y) for x, y in POINTS],
[(x + 20, y) for x, y in POINTS],
]

    completed = service.register_immediately(
        "alice",
        "alice@example.com",
        IMAGE,
        WIDTH,
        HEIGHT,
        POINTS,
        confirmations,
        "manual",
        25,
    )

    assert completed.user is not None
    credential = session.scalar(select(GraphicalPassword))
    assert credential is not None
    assert credential.tolerance_mode == "manual"
    assert credential.tolerance_radius == 25
    user, _, _ = service.login(
        "alice@example.com",
        IMAGE,
        WIDTH,
        HEIGHT,
        [(x + 25, y) for x, y in POINTS],
    )
    assert user.id == completed.user.id
    with pytest.raises(InvalidAuthenticationError):
        service.login(
            "alice@example.com",
            IMAGE,
            WIDTH,
            HEIGHT,
            [(x + 26, y) for x, y in POINTS],
        )

def test_staged_manual_tolerance_remains_fixed(
auth_service: tuple[AuthService, Session],
) -> None:
service, session = auth_service
progress = service.start_registration(
"alice",
"alice@example.com",
IMAGE,
WIDTH,
HEIGHT,
POINTS,
"manual",
20,
)
repeated = [(x + 17, y) for x, y in POINTS]

    service.register_repetition(progress.registration_id, repeated)
    completed = service.register_repetition(progress.registration_id, repeated)

    assert completed.user is not None
    credential = session.scalar(select(GraphicalPassword))
    assert credential is not None
    assert credential.tolerance_mode == "manual"
    assert credential.tolerance_radius == 20

def test*manual_tolerance_rejects_points_that_are_too_close(
auth_service: tuple[AuthService, Session],
) -> None:
service, * = auth_service
points = [(432, 162), (470, 162), \*POINTS[2:]]

    with pytest.raises(InvalidSelectionError, match="too close"):
        service.start_registration(
            "alice",
            "alice@example.com",
            IMAGE,
            WIDTH,
            HEIGHT,
            points,
            "manual",
            20,
        )

def test*manual_confirmation_must_fit_the_chosen_radius(
auth_service: tuple[AuthService, Session],
) -> None:
service, * = auth_service
progress = service.start_registration(
"alice",
"alice@example.com",
IMAGE,
WIDTH,
HEIGHT,
POINTS,
"manual",
5,
)

    attempt = service.register_repetition(
        progress.registration_id,
        [(x + 6, y) for x, y in POINTS],
    )

    assert not attempt.attempt_correct
    assert attempt.consecutive_successes == 0

================================================
FILE: tests/unit/application/test_auth_image_selection.py
================================================
from random import Random

import pytest

from app.application.auth.image_selection import (
InsufficientImageCatalogError,
RegisteredImageUnavailableError,
select_login_images,
)

IMAGE_IDS = ["image-1", "image-2", "image-3", "image-4", "image-5"]

def test_login_options_have_three_distinct_images_and_keep_registered_image() -> None:
options = select_login_images(IMAGE_IDS, "image-3", Random(7))

    assert len(options) == 3
    assert len(set(options)) == 3
    assert "image-3" in options

def test_registered_image_appears_in_each_random_position() -> None:
positions = {
select_login_images(IMAGE_IDS, "image-3", Random(seed)).index("image-3")
for seed in range(30)
}

    assert positions == {0, 1, 2}

def test_unknown_account_gets_three_random_distinct_images() -> None:
options = select_login_images(IMAGE_IDS, rng=Random(7))

    assert len(options) == 3
    assert len(set(options)) == 3
    assert set(options) <= set(IMAGE_IDS)

def test_duplicate_catalog_ids_never_create_duplicate_choices() -> None:
options = select_login_images(
["image-1", "image-1", "image-2", "image-3", "image-4"],
"image-1",
Random(7),
)

    assert len(options) == 3
    assert len(set(options)) == 3

def test_catalog_with_fewer_than_three_unique_images_fails_explicitly() -> None:
with pytest.raises(InsufficientImageCatalogError):
select_login_images(["image-1", "image-1", "image-2"])

def test_missing_registered_image_is_not_replaced_by_a_distractor() -> None:
with pytest.raises(RegisteredImageUnavailableError):
select_login_images(IMAGE_IDS, "retired-image", Random(7))

================================================
FILE: tests/unit/application/test_passpoints.py
================================================
import json

import pytest

from app.application.passpoints.method import Passpoints

IMAGE = "botanical-garden"
WIDTH = 1920
HEIGHT = 1080
TOLERANCE = 10
SECRET = "test-encryption-secret-32-bytes!"
POINTS = [
(432, 162),
(654, 367),
(1422, 799),
(1038, 583),
(462, 907),
]

def create_saved_credential(points=POINTS, tolerance=TOLERANCE):
verifier = Passpoints.create_credential(
IMAGE, WIDTH, HEIGHT, points, tolerance
)
encrypted_points = Passpoints.encrypt_points(
IMAGE, WIDTH, HEIGHT, points, SECRET, tolerance
)
return verifier, encrypted_points

def verify(points, verifier, encrypted_points, tolerance=TOLERANCE, image=IMAGE):
return Passpoints.verify_credential(
image,
WIDTH,
HEIGHT,
points,
verifier,
encrypted_points,
tolerance,
SECRET,
)

def test_credential_stores_an_argon2_verifier_and_encrypted_coordinates() -> None:
verifier, encrypted_points = create_saved_credential()

    assert verifier.startswith("$argon2id$")
    assert encrypted_points != json.dumps(POINTS)
    assert all(str(coordinate) not in encrypted_points for point in POINTS for coordinate in point)

def test_same_and_nearby_ordered_points_verify_inside_euclidean_tolerance() -> None:
verifier, encrypted_points = create_saved_credential()
moved = [(x + 6, y + 7) for x, y in POINTS]

    assert verify(POINTS, verifier, encrypted_points)
    assert verify(moved, verifier, encrypted_points)

def test_point_outside_tolerance_does_not_verify() -> None:
verifier, encrypted_points = create_saved_credential()
moved = [(x + 11, y) for x, y in POINTS]

    assert not verify(moved, verifier, encrypted_points)

def test_tolerance_radius_is_selected_and_persisted_in_verifier_flow() -> None:
verifier, encrypted_points = create_saved_credential(tolerance=20)
moved = [(x + 19, y) for x, y in POINTS]

    assert verify(moved, verifier, encrypted_points, tolerance=20)
    assert not verify(moved, verifier, encrypted_points, tolerance=10)

def test_order_and_image_binding_are_preserved() -> None:
verifier, encrypted_points = create_saved_credential()

    assert not verify(list(reversed(POINTS)), verifier, encrypted_points)
    assert not verify(POINTS, verifier, encrypted_points, image="different-image")

def test_tampered_or_missing_encrypted_coordinates_fail_closed() -> None:
verifier, encrypted_points = create_saved_credential()

    assert not verify(POINTS, verifier, encrypted_points[:-2] + "xx")
    assert not verify(POINTS, verifier, None)

@pytest.mark.parametrize("radius", [4, 31])
def test_tolerance_radius_must_be_between_five_and_thirty(radius: int) -> None:
with pytest.raises(ValueError, match="between 5 and 30"):
Passpoints.create_credential(IMAGE, WIDTH, HEIGHT, POINTS, radius)

def test_points_with_overlapping_tolerance_regions_are_rejected() -> None:
too_close = [(100, 100), (119, 100), \*POINTS[2:]]

    with pytest.raises(ValueError, match="too close"):
        Passpoints.create_credential(IMAGE, WIDTH, HEIGHT, too_close, 10)

def test_adaptive_tolerance_uses_deviation_margin_and_spacing_cap() -> None:
assert Passpoints.estimate_tolerance_radius(8.2, POINTS) == 11
close_points = [(100, 100), (130, 100), \*POINTS[2:]]
assert Passpoints.estimate_tolerance_radius(25, close_points) == 14
assert Passpoints.estimate_tolerance_radius(0, POINTS) == 5

================================================
FILE: tests/unit/application/test_passpoints_tolerance.py
================================================
from app.application.passpoints.method import Passpoints

IMAGE = "botanical-garden"
WIDTH = 1920
HEIGHT = 1080
POINTS = [
(432, 162),
(654, 367),
(1422, 799),
(1038, 583),
(462, 907),
]
SECRET = "test-encryption-secret-32-bytes!"

def test_moved_points_within_tolerance_verify_against_saved_coordinates() -> None:
verifier = Passpoints.create_credential(IMAGE, WIDTH, HEIGHT, POINTS, 10)
encrypted = Passpoints.encrypt_points(
IMAGE, WIDTH, HEIGHT, POINTS, SECRET, 10
)
moved = [(x + 6, y + 7) for x, y in POINTS]

    assert Passpoints.verify_credential(
        IMAGE, WIDTH, HEIGHT, moved, verifier, encrypted, 10, SECRET
    )

def test_selection_outside_tolerance_region_is_rejected() -> None:
verifier = Passpoints.create_credential(IMAGE, WIDTH, HEIGHT, POINTS, 5)
encrypted = Passpoints.encrypt_points(
IMAGE, WIDTH, HEIGHT, POINTS, SECRET, 5
)
moved = [(x + 6, y) for x, y in POINTS]

    assert not Passpoints.verify_credential(
        IMAGE, WIDTH, HEIGHT, moved, verifier, encrypted, 5, SECRET
    )

================================================
FILE: tests/unit/application/test_security.py
================================================
from app.application.analysis.security import assess_security
from app.domain.point import Point
from app.geometry.delaunay.triangulator import triangulate
from app.statistics.angle_test.test import AngleTestResult
from app.statistics.perimeter_test.test import PerimeterTestStatistic

def perimeter_test(reject_null: bool, statistic: float):
return PerimeterTestStatistic(
statistic=statistic,
critical_value=1.96,
alpha=0.05,
reject_null=reject_null,
)

def points():
return [
Point(100, 100),
Point(500, 100),
Point(500, 500),
Point(100, 500),
Point(300, 300),
]

def grouped_points():
return [
Point(100, 100),
Point(140, 100),
Point(140, 140),
Point(100, 140),
Point(120, 120),
]

def triangles_for(points):
return triangulate(points).triangles

def angle_test(reject_null: bool):
return AngleTestResult(
average_max_angle=150.0,
statistic=2.0,
critical_value=1.64,
alpha=0.05,
reject_null=reject_null,
)

def test_rejected_low_perimeter_statistic_is_grouped_pattern():
result = assess_security(
perimeter_test=perimeter_test(True, -2.1),
angle_test=angle_test(False),
points=grouped_points(),
triangles=triangles_for(grouped_points()),
image_width=1920,
image_height=1080,
)

    assert result.is_weak is True
    assert result.level == "Baja"
    assert result.patterns == ["Patrón agrupado"]

def test_rejected_high_perimeter_statistic_is_regular_pattern():
result = assess_security(
perimeter_test=perimeter_test(True, 2.1),
angle_test=angle_test(False),
points=points(),
triangles=triangles_for(points()),
image_width=1920,
image_height=1080,
)

    assert result.patterns == ["Patrón regular"]
    assert result.level == "Media"

def test_rejected_angle_test_reports_one_pattern():
result = assess_security(
perimeter_test=perimeter_test(False, 0.0),
angle_test=angle_test(True),
points=points(),
triangles=triangles_for(points()),
image_width=1920,
image_height=1080,
)

    assert result.patterns == ["Patrón angular"]
    assert result.level == "Media"

def test_no_rejected_test_is_high_security_without_pattern():
result = assess_security(
perimeter_test=perimeter_test(False, 0.0),
angle_test=angle_test(False),
points=points(),
triangles=triangles_for(points()),
image_width=1920,
image_height=1080,
)

    assert result.is_weak is False
    assert result.level == "Alta"
    assert result.patterns == []
    assert "No se detectó" in result.explanation

def test_rejected_angle_test_identifies_line_pattern():
line_points = [
Point(100, 300),
Point(350, 315),
Point(650, 290),
Point(950, 325),
Point(1300, 300),
]
result = assess_security(
perimeter_test=perimeter_test(False, 0.0),
angle_test=angle_test(True),
points=line_points,
triangles=triangles_for(line_points),
image_width=1920,
image_height=1080,
)

    assert result.patterns == ["Patrón Line"]
    assert result.is_weak is True

def test_independent_rejections_report_multiple_patterns_and_low_security():
result = assess_security(
perimeter_test=perimeter_test(True, 2.1),
angle_test=angle_test(True),
points=points(),
triangles=triangles_for(points()),
image_width=1920,
image_height=1080,
)

    assert result.patterns == ["Patrón regular", "Patrón angular"]
    assert result.level == "Baja"
    assert [detail.pattern_id for detail in result.pattern_details] == [
        "regular",
        "angular",
    ]

def test_grouping_and_angle_detection_are_both_reported():
selected_points = grouped_points()
result = assess_security(
perimeter_test=perimeter_test(True, -2.1),
angle_test=angle_test(True),
points=selected_points,
triangles=triangles_for(selected_points),
image_width=1920,
image_height=1080,
)

    assert "Patrón agrupado" in result.patterns
    assert any(
        pattern in result.patterns
        for pattern in ("Patrón Line", "Patrón Diag", "Patrón angular")
    )
    assert len(result.pattern_details) >= 2

def test_rejected_perimeter_without_geometric_pattern_is_not_weak():
irregular_points = [
Point(214, 173),
Point(843, 921),
Point(1472, 284),
Point(1165, 735),
Point(521, 492),
]
result = assess_security(
perimeter_test=perimeter_test(True, -2.1),
angle_test=angle_test(False),
points=irregular_points,
triangles=triangles_for(irregular_points),
image_width=1920,
image_height=1080,
)

    assert result.is_weak is False
    assert result.patterns == []

================================================
FILE: tests/unit/application/analysis/methods/**init**.py
================================================
[Empty file]

================================================
FILE: tests/unit/application/analysis/methods/mean_distance_convex_hull/**init**.py
================================================
[Empty file]

================================================
FILE: tests/unit/application/analysis/methods/mean_distance_convex_hull/test_passpoint_patterns.py
================================================
import pytest

from app.application.analysis.methods.mean_distance_convex_hull.pattern_detector import (
AGRUPADO, REGULAR, evaluate_password,
)
from app.statistics.mean_distance_convex_hull.tests import run_aec, run_dm, run_pec

def test_dm_uses_normal_reference_and_detects_lower_tail():
result = run_dm(399.0, 1920, 1080, alpha=0.1)
assert result.statistic == pytest.approx((399 - 798) / 168)
assert result.detected_pattern == AGRUPADO

def test_dm_rejects_unsupported_resolution():
with pytest.raises(ValueError, match="no calibrada"):
run_dm(500, 900, 600)

def test_pec_requires_calibrated_resolution():
with pytest.raises(ValueError, match="1920x1080"):
run_pec(1000, 1366, 768)

def test_pec_rejects_values_outside_johnson_domain():
with pytest.raises(ValueError, match="dominio"):
run_pec(5071, 1920, 1080)

def test_aec_uses_weibull_percentile_region(): # Área cercana al máximo del rectángulo: cola derecha de la Weibull.
result = run_aec(1_000_000, 1920, 1080, alpha=0.05)
assert result.detected_pattern == REGULAR

def test_evaluation_requires_exactly_five_distinct_points():
with pytest.raises(ValueError, match="exactamente cinco"):
evaluate_password([(0, 0), (1, 1)], 1920, 1080)
with pytest.raises(ValueError, match="distintos"):
evaluate_password([(0, 0)] \* 5, 1920, 1080)

def test_evaluation_reports_only_supported_tests_for_800x480():
points = [(100, 100), (300, 100), (500, 300), (200, 400), (700, 450)]
result = evaluate_password(points, 800, 480)
assert set(result.resultados) == {"DM"}

def test_evaluation_reports_three_tests_for_1920x1080():
points = [(100, 100), (300, 100), (500, 300), (200, 400), (700, 450)]
result = evaluate_password(points, 1920, 1080)
assert set(result.resultados) == {"DM", "PEC", "AEC"}

def test_aec_lower_tail_is_rejected_but_not_labeled_as_validated_cluster():
result = run_aec(1_000.0, 1920, 1080, alpha=0.05)
assert result.reject_null is True
assert result.detected_pattern is None

def test_unvalidated_tail_rejection_is_reported_without_claiming_randomness(): # Cinco puntos muy próximos generan un AEC en la cola inferior.
points = [(100, 100), (101, 100), (101, 101), (100, 101), (100.5, 100.5)]
result = evaluate_password(points, 1920, 1080, alpha=0.05)
assert "AEC" in result.resultados
assert result.resultados["AEC"].rechazo_h0 is True
assert result.resultados["AEC"].patron == "sin_patron_detectado"
assert "rechazó H0" in result.mensaje
assert "sin clasificación respaldada" in result.mensaje

================================================
FILE: tests/unit/domain/**init**.py
================================================
[Empty file]

================================================
FILE: tests/unit/geometry/**init**.py
================================================
[Empty file]

================================================
FILE: tests/unit/geometry/test_angles.py
================================================
import pytest

from app.domain.point import Point
from app.domain.triangle import Triangle
from app.geometry.triangle.angles import (
average_max_delaunay_angle,
triangle_angles_degrees,
triangle_max_angle_degrees,
)

def right_triangle() -> Triangle:
return Triangle(
(
Point(0, 0),
Point(3, 0),
Point(0, 4),
)
)

def test_triangle_angles():
triangle = right_triangle()

    angles = triangle_angles_degrees(triangle)

    assert angles[0] == pytest.approx(90.0)
    assert angles[1] == pytest.approx(
        53.130102354
    )
    assert angles[2] == pytest.approx(
        36.869897646
    )

def test_triangle_angles_sum_180():
triangle = right_triangle()

    angles = triangle_angles_degrees(triangle)

    assert sum(angles) == pytest.approx(180.0)

def test_triangle_max_angle():
triangle = right_triangle()

    maximum = triangle_max_angle_degrees(triangle)

    assert maximum == pytest.approx(90.0)

def test_average_max_delaunay_angle():
triangle = right_triangle()

    average = average_max_delaunay_angle(
        (triangle, triangle)
    )

    assert average == pytest.approx(90.0)

def test_triangle_angles_reject_degenerate_triangle():
from app.geometry.triangle.validation import TriangleValidationError

    triangle = Triangle((Point(0, 0), Point(1, 0), Point(2, 0)))

    with pytest.raises(TriangleValidationError):
        triangle_angles_degrees(triangle)

================================================
FILE: tests/unit/geometry/test_delaunay.py
================================================
import pytest

from app.domain.point import Point
from app.domain.triangle import Triangle
from app.geometry.delaunay.converter import points_from_coordinates
from app.geometry.delaunay.triangulator import triangulate
from app.geometry.delaunay.validator import DelaunayValidationError
from app.geometry.geometry_utils import (
are_collinear,
cross_product,
)
from app.geometry.triangle.validation import (
TriangleValidationError,
validate_triangle,
)

def valid_points() -> list[Point]:
return [
Point(0, 0),
Point(10, 0),
Point(10, 10),
Point(0, 10),
Point(5, 5),
]

def test_converter_creates_points():
coordinates = [
(0, 0),
(10, 0),
(10, 10),
(0, 10),
(5, 5),
]

    points = points_from_coordinates(coordinates)

    assert len(points) == 5
    assert points[0] == Point(0, 0)
    assert points[4] == Point(5, 5)

def test_delaunay_creates_triangles():
triangulation = triangulate(valid_points())

    assert len(triangulation.triangles) > 0

    for triangle in triangulation.triangles:
        assert len(triangle.vertices) == 3

def test_delaunay_rejects_wrong_number_of_points():
points = valid_points()[:4]

    with pytest.raises(DelaunayValidationError):
        triangulate(points)

def test_cross_product_for_counterclockwise_points():
result = cross_product(
Point(0, 0),
Point(1, 0),
Point(1, 1),
)

    assert result > 0

def test_collinear_points():
assert are_collinear(
Point(0, 0),
Point(1, 1),
Point(2, 2),
)

def test_non_collinear_points():
assert not are_collinear(
Point(0, 0),
Point(1, 0),
Point(1, 1),
)

def test_valid_triangle():
triangle = Triangle(
(
Point(0, 0),
Point(3, 0),
Point(0, 4),
)
)

    validate_triangle(triangle)

def test_invalid_triangle():
triangle = Triangle(
(
Point(0, 0),
Point(1, 0),
Point(2, 0),
)
)

    with pytest.raises(TriangleValidationError):
        validate_triangle(triangle)

def test_triangulation_rejects_nearly_collinear_points():
points = [
Point(0, 0),
Point(1, 0),
Point(2, 1e-14),
Point(3, 0),
Point(4, 0),
]

    with pytest.raises(DelaunayValidationError) as exc_info:
        triangulate(points)

    assert exc_info.value.validation_type == "collinear_points"

def test_delaunay_output_is_repeatable_for_same_input():
points = valid_points()

    first = triangulate(points)
    second = triangulate(points)

    assert first == second

def test_cocircular_permutations_produce_valid_covering_triangulations():
"""Cocircular inputs may admit different diagonals; validate geometry, not identity."""
from itertools import permutations
from math import cos, pi, sin

    points = [
        Point(100 * cos(2 * pi * index / 5), 100 * sin(2 * pi * index / 5))
        for index in range(5)
    ]

    def polygon_area(vertices):
        return abs(sum(
            vertices[i].x * vertices[(i + 1) % len(vertices)].y
            - vertices[(i + 1) % len(vertices)].x * vertices[i].y
            for i in range(len(vertices))
        )) / 2

    expected_area = polygon_area(points)
    for ordering in permutations(points):
        result = triangulate(list(ordering))
        assert len(result.triangles) == 3
        triangle_area = sum(
            abs(
                (t.vertices[1].x - t.vertices[0].x)
                * (t.vertices[2].y - t.vertices[0].y)
                - (t.vertices[2].x - t.vertices[0].x)
                * (t.vertices[1].y - t.vertices[0].y)
            ) / 2
            for t in result.triangles
        )
        assert triangle_area == pytest.approx(expected_area, rel=1e-8)

================================================
FILE: tests/unit/geometry/test_delaunay_validation.py
================================================
import pytest

from app.domain.point import Point
from app.geometry.delaunay.validator import (
DelaunayValidationError,
validate_points,
)

class TestDelaunayValidationEnhanced:
"""Test enhanced error handling for Delaunay validation."""

    def test_duplicate_points_error_includes_validation_type(self):
        """Test that duplicate points error includes validation type and details."""
        duplicate_points = [
            Point(0, 0),
            Point(10, 0),
            Point(10, 10),
            Point(0, 0),  # Duplicate
            Point(5, 5),
        ]

        with pytest.raises(DelaunayValidationError) as exc_info:
            validate_points(duplicate_points)

        error = exc_info.value
        assert error.validation_type == "duplicate_points"
        assert error.details.get("duplicate_indices") is not None
        assert (0, 3) in error.details.get("duplicate_indices")

    def test_wrong_point_count_error_includes_details(self):
        """Test that wrong point count error includes details."""
        insufficient_points = [
            Point(0, 0),
            Point(10, 0),
            Point(10, 10),
            Point(0, 10),
        ]

        with pytest.raises(DelaunayValidationError) as exc_info:
            validate_points(insufficient_points)

        error = exc_info.value
        assert error.validation_type == "point_count"
        assert error.details.get("expected") == 5
        assert error.details.get("received") == 4

    def test_collinear_points_error_includes_points(self):
        """Test that collinear points error includes all point coordinates."""
        collinear_points = [
            Point(0, 0),
            Point(1, 1),
            Point(2, 2),
            Point(3, 3),
            Point(4, 4),
        ]

        with pytest.raises(DelaunayValidationError) as exc_info:
            validate_points(collinear_points)

        error = exc_info.value
        assert error.validation_type == "collinear_points"
        assert "all_points" in error.details

    def test_valid_points_pass_validation(self):
        """Test that valid points pass validation without errors."""
        valid_points = [
            Point(0, 0),
            Point(10, 0),
            Point(10, 10),
            Point(0, 10),
            Point(5, 5),
        ]

        # Should not raise any exception
        validate_points(valid_points)

    def test_multiple_duplicates_are_identified(self):
        """Test that multiple duplicate pairs are identified."""
        points = [
            Point(0, 0),  # index 0
            Point(0, 0),  # index 1 - duplicate of 0
            Point(10, 10),  # index 2
            Point(10, 10),  # index 3 - duplicate of 2
            Point(5, 5),
        ]

        with pytest.raises(DelaunayValidationError) as exc_info:
            validate_points(points)

        error = exc_info.value
        duplicates = error.details.get("duplicate_indices")
        assert (0, 1) in duplicates
        assert (2, 3) in duplicates

    def test_error_message_clarity(self):
        """Test that error messages are clear and helpful."""
        duplicate_points = [
            Point(5, 5),
            Point(5, 5),
            Point(10, 0),
            Point(0, 10),
            Point(3, 3),
        ]

        with pytest.raises(DelaunayValidationError) as exc_info:
            validate_points(duplicate_points)

        error = exc_info.value
        assert "unique" in error.message.lower()
        assert "Duplicate points detected" in error.message

def test_nearly_collinear_points_are_rejected():
points = [
Point(0, 0),
Point(1, 0),
Point(2, 1e-14),
Point(3, 0),
Point(4, 0),
]

    with pytest.raises(DelaunayValidationError) as exc_info:
        validate_points(points)

    assert exc_info.value.validation_type == "collinear_points"

def test_collinearity_tolerance_is_scale_independent():
from app.geometry.geometry_utils import are_collinear

    assert are_collinear(Point(0, 0), Point(1, 0), Point(2, 1e-14))
    assert are_collinear(Point(0, 0), Point(1e6, 0), Point(2e6, 1e-8))

================================================
FILE: tests/unit/geometry/test_distance.py
================================================
import pytest

from app.domain.point import Point
from app.geometry.distance.euclidean import euclidean_distance
from app.geometry.distance.matrix import distance_matrix

def test_euclidean_distance():
first = Point(0, 0)
second = Point(3, 4)

    result = euclidean_distance(first, second)

    assert result == pytest.approx(5.0)

def test_euclidean_distance_is_symmetric():
first = Point(0, 0)
second = Point(3, 4)

    assert euclidean_distance(first, second) == pytest.approx(
        euclidean_distance(second, first)
    )

def test_distance_matrix():
points = [
Point(0, 0),
Point(3, 4),
Point(3, 0),
]

    matrix = distance_matrix(points)

    assert matrix[0][0] == pytest.approx(0.0)
    assert matrix[1][1] == pytest.approx(0.0)
    assert matrix[2][2] == pytest.approx(0.0)

    assert matrix[0][1] == pytest.approx(5.0)
    assert matrix[1][0] == pytest.approx(5.0)

    assert matrix[0][2] == pytest.approx(3.0)
    assert matrix[2][0] == pytest.approx(3.0)

    assert matrix[1][2] == pytest.approx(4.0)
    assert matrix[2][1] == pytest.approx(4.0)

================================================
FILE: tests/unit/geometry/test_perimeter.py
================================================
import pytest

from app.domain.point import Point
from app.domain.triangle import Triangle
from app.geometry.triangle.perimeter import (
average_delaunay_perimeter,
triangle_perimeter,
)
from app.geometry.triangle.sides import triangle_side_lengths

def right_triangle() -> Triangle:
return Triangle(
(
Point(0, 0),
Point(3, 0),
Point(0, 4),
)
)

def test_triangle_side_lengths():
triangle = right_triangle()

    sides = triangle_side_lengths(triangle)

    assert sides[0] == pytest.approx(5.0)
    assert sides[1] == pytest.approx(4.0)
    assert sides[2] == pytest.approx(3.0)

def test_triangle_perimeter():
triangle = right_triangle()

    perimeter = triangle_perimeter(triangle)

    assert perimeter == pytest.approx(12.0)

def test_average_delaunay_perimeter():
triangle = right_triangle()

    average = average_delaunay_perimeter(
        (triangle, triangle)
    )

    assert average == pytest.approx(12.0)

================================================
FILE: tests/unit/infrastructure/test_database_session.py
================================================
from sqlalchemy import create_engine

from app.infrastructure.database import session as database_session

def test_session_factory_reuses_engine_until_disposed(monkeypatch) -> None:
database_session.dispose_database_engine()
engines = []

    def create_test_engine(database_url=None):
        engine = create_engine("sqlite://")
        engines.append(engine)
        return engine

    monkeypatch.setattr(
        database_session, "create_database_engine", create_test_engine
    )

    first_factory = database_session.get_session_factory()
    second_factory = database_session.get_session_factory()

    assert first_factory is second_factory
    assert len(engines) == 1

    database_session.dispose_database_engine()
    third_factory = database_session.get_session_factory()

    assert third_factory is not first_factory
    assert len(engines) == 2

    database_session.dispose_database_engine()

================================================
FILE: tests/unit/reporting/test_console.py
================================================
from app.reporting.models import TestReport as ReportModel

def test_report_decision_for_rejected_null_hypothesis():
report = ReportModel("angle", "Angle test", 2.0, 1.64, 0.05, True)

    assert report.decision == "REJECT H0"

def test_report_decision_for_non_rejected_null_hypothesis():
report = ReportModel("angle", "Angle test", 0.5, 1.64, 0.05, False)

    assert report.decision == "DO NOT REJECT H0"

================================================
FILE: tests/unit/statistics/**init**.py
================================================
[Empty file]

================================================
FILE: tests/unit/statistics/angle_test/**init**.py
================================================
[Empty file]

================================================
FILE: tests/unit/statistics/angle_test/test.py
================================================
import pytest

from app.statistics.angle_test.critical_region import (
critical_value,
is_in_critical_region,
)
from app.statistics.angle_test.test import run_test

def test_critical_value_alpha_005():
result = critical_value(0.05)

    assert result == pytest.approx(
        1.644853,
        abs=1e-5,
    )

def test_critical_value_alpha_001():
result = critical_value(0.01)

    assert result == pytest.approx(
        2.326348,
        abs=1e-5,
    )

def test_statistic_inside_right_critical_region():
assert is_in_critical_region(
2.0,
0.05,
)

def test_statistic_outside_right_critical_region():
assert not is_in_critical_region(
1.0,
0.05,
)

def test_negative_statistic_is_not_in_critical_region():
assert not is_in_critical_region(
-2.0,
0.05,
)

def test_angle_test_rejects_null():
result = run_test(
average_max_angle=150.0,
alpha=0.05,
)

    assert result.statistic > result.critical_value
    assert result.reject_null is True
    assert result.alpha == pytest.approx(0.05)
    assert result.critical_value == pytest.approx(1.6448536)

def test_angle_test_does_not_reject_null():
result = run_test(
average_max_angle=111.8,
alpha=0.05,
)

    assert result.statistic == pytest.approx(0.0)
    assert result.reject_null is False
    assert result.alpha == pytest.approx(0.05)
    assert result.critical_value == pytest.approx(1.6448536)

def test_angle_test_is_not_applicable_outside_calibrated_resolution():
result = run_test(
average_max_angle=150.0,
alpha=0.05,
image_width=800,
image_height=480,
)
assert result.applicable is False
assert result.reject_null is False

================================================
FILE: tests/unit/statistics/angle_test/test_standardization.py
================================================
import pytest

from app.statistics.angle_test.normal_distribution import (
AMADT_PARAMETERS,
)
from app.statistics.angle_test.standardization import (
standardize,
)
from app.statistics.angle_test.statistic import (
angle_statistic,
)

def test_reference_mean_produces_zero():
result = standardize(
AMADT_PARAMETERS.mean
)

    assert result == pytest.approx(0.0)

def test_standardization_above_mean():
result = standardize(129.0)

    expected = (
        129.0 - 111.8
    ) / 17.2

    assert result == pytest.approx(expected)

def test_angle_statistic_uses_standardization():
result = angle_statistic(111.8)

    assert result == pytest.approx(0.0)

@pytest.mark.parametrize("value", [float("nan"), float("inf"), -float("inf")])
def test_standardization_rejects_non_finite_values(value):
with pytest.raises(ValueError, match="finite"):
standardize(value)

================================================
FILE: tests/unit/statistics/perimeter_test/**init**.py
================================================
[Empty file]

================================================
FILE: tests/unit/statistics/perimeter_test/test.py
================================================
import pytest

from app.statistics.perimeter_test.critical_region import (
critical_value,
is_in_critical_region,
)
from app.statistics.perimeter_test.test import run_test

def test_critical_value_for_alpha_005():
result = critical_value(0.05)

    assert result == pytest.approx(1.959964, abs=1e-5)

def test_statistic_inside_critical_region():
assert is_in_critical_region(2.0, 0.05)

def test_statistic_outside_critical_region():
assert not is_in_critical_region(1.0, 0.05)

def test_negative_statistic_inside_critical_region():
assert is_in_critical_region(-2.0, 0.05)

def test_perimeter_test_returns_decision():
result = run_test(
average_perimeter=3702.9,
image_width=1920,
image_height=1080,
alpha=0.01,
)

    assert result.statistic == pytest.approx(
        5.6558,
        abs=1e-3,
    )

    assert result.critical_value == pytest.approx(
        2.5758,
        abs=1e-3,
    )

    assert result.reject_null is True
    assert result.alpha == pytest.approx(0.01)

def test_perimeter_test_does_not_reject_null():
result = run_test(
average_perimeter=2109.87,
image_width=1920,
image_height=1080,
alpha=0.05,
)

    assert abs(result.statistic) < result.critical_value
    assert result.reject_null is False
    assert result.alpha == pytest.approx(0.05)

================================================
FILE: tests/unit/statistics/perimeter_test/test_johnson_sb.py
================================================
import pytest
import math

from app.statistics.perimeter_test.johnson_sb import (
PARAMETERS_BY_IMAGE_SIZE,
)
from app.statistics.perimeter_test.transformation import (
JohnsonSBTransformationError,
transform,
)

def test_1920x1080_parameters():
parameters = PARAMETERS_BY_IMAGE_SIZE[(1920, 1080)]

    assert parameters.gamma == pytest.approx(-0.21458)
    assert parameters.delta == pytest.approx(2.0283)
    assert parameters.lambda_ == pytest.approx(3940.5)
    assert parameters.xi == pytest.approx(-30.961)

def test_johnson_sb_transformation():
parameters = PARAMETERS_BY_IMAGE_SIZE[(1920, 1080)]

    result = transform(2000.0, parameters)

    assert math.isfinite(result)

def test_johnson_sb_rejects_value_outside_domain():
parameters = PARAMETERS_BY_IMAGE_SIZE[(1920, 1080)]

    with pytest.raises(JohnsonSBTransformationError):
        transform(parameters.xi, parameters)

@pytest.mark.parametrize("value", [math.nan, math.inf, -math.inf])
def test_johnson_sb_rejects_non_finite_values(value):
parameters = PARAMETERS_BY_IMAGE_SIZE[(1920, 1080)]

    with pytest.raises(JohnsonSBTransformationError):
        transform(value, parameters)
