# DigitalCare · Backend (Spring Boot + JWT Security)

API REST con la arquitectura de seguridad JWT del curso UPC.

## Ejecutar

```bash
./mvnw spring-boot:run     # Linux/macOS
mvnw.cmd spring-boot:run   # Windows
```

Arranca en http://localhost:8080 con H2 en memoria.

## Usuarios de prueba

- `admin` / `admin123`  (ROLE_ADMIN, ROLE_USER)
- `usuario` / `usuario123`  (ROLE_USER)

## Endpoints de seguridad

| Método | Ruta                       | Acceso            |
|--------|----------------------------|-------------------|
| POST   | `/api/authenticate`        | Público           |
| POST   | `/api/user`                | ROLE_ADMIN        |
| POST   | `/api/rol`                 | ROLE_ADMIN        |
| POST   | `/api/save/{uId}/{rId}`    | ROLE_ADMIN        |
| GET    | `/api/admin`               | ROLE_ADMIN        |
| GET    | `/api/user-test`           | ROLE_USER / ADMIN |

`POST /api/authenticate` devuelve el JWT en el header **Authorization** y los
roles en el cuerpo. Reenvía ese token como `Authorization: Bearer <token>`.

## PostgreSQL

Edita `src/main/resources/application.properties`: comenta el bloque H2 y
descomenta el de PostgreSQL (BD `db_digitalcare`).
