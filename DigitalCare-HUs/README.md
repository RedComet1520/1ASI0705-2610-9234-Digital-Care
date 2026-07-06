# DigitalCare · Fullstack (Angular 17 + Spring Boot + JWT Security)

Proyecto completo: landing page **Elderly** (Angular 17) conectada a un backend
**Spring Boot** con la arquitectura de seguridad **JWT** del curso UPC
(token firmado con **HS512**, contraseñas con **BCrypt**, roles con `@PreAuthorize`).

```
DigitalCare-fullstack/
├─ backend/    → Spring Boot (API REST + Spring Security + JWT)  · puerto 8080
└─ frontend/   → Angular 17 (landing + login)                    · puerto 4200
```

## 1) Backend

Requiere **JDK 17+**. No necesitas instalar Maven (incluye el wrapper).

```bash
cd backend
./mvnw spring-boot:run        # Linux / macOS
mvnw.cmd spring-boot:run      # Windows
```

- Arranca con **H2 en memoria** (no hace falta instalar nada).
- Para **PostgreSQL**: en `src/main/resources/application.properties`
  comenta el bloque H2 y descomenta el de PostgreSQL.
- Swagger: http://localhost:8080/swagger-ui.html
- Consola H2: http://localhost:8080/h2-console
  (URL `jdbc:h2:mem:db_digitalcare`, user `sa`, sin contraseña)

### Usuarios de prueba (creados al arrancar)

| Usuario   | Contraseña   | Roles                |
|-----------|--------------|----------------------|
| `admin`   | `admin123`   | ROLE_ADMIN, ROLE_USER|
| `usuario` | `usuario123` | ROLE_USER            |

### Arquitectura de seguridad (paquete `com.upc.cuidomayor.security`)

```
security/
├─ config/
│  ├─ SecurityConfig.java          # SecurityFilterChain, BCrypt, CORS, @EnableMethodSecurity
│  └─ DataLoaderSeguridad.java     # siembra roles y usuarios de prueba
├─ controllers/
│  ├─ AuthController.java          # POST /api/authenticate
│  ├─ UserController.java          # POST /api/user, /api/rol, /api/save/{u}/{r}  (ADMIN)
│  └─ TestController.java          # GET /api/admin, /api/user-test  (roles)
├─ dtos/        AuthRequestDTO, AuthResponseDTO
├─ entities/    User, Role  (Many-to-Many vía user_roles)
├─ filters/     JwtRequestFilter   # valida el Bearer token por request
├─ repositories/ UserRepository (findByUsername, insertUserRol), RoleRepository
├─ services/    CustomUserDetailsService, UserService
└─ util/        JwtUtil            # genera/valida JWT con HS512
```

### Flujo de autenticación

1. `POST /api/authenticate` con `{ "username", "password" }`.
2. `AuthenticationManager` valida contra el hash **BCrypt** guardado.
3. Si es correcto, `JwtUtil` emite un **JWT HS512**; el token viaja en el
   header de respuesta **`Authorization`** (junto con los roles en el body).
4. El frontend guarda el token y lo reenvía en cada petición.
5. `JwtRequestFilter` valida la firma y autentica al usuario por request
   (sesión **stateless**).
6. Los endpoints sensibles se protegen con `@PreAuthorize("hasRole('ADMIN')")`.

> Las tablas de seguridad (`users`, `roles_seguridad`, `user_roles`) son
> independientes de las entidades de negocio (`usuarios`, `roles`, etc.).

## 2) Frontend

Requiere **Node.js 18.13+** (recomendado 20 LTS).

```bash
cd frontend
npm install
ng serve          # o: npm start
```

Abre http://localhost:4200

- `/` → landing page Elderly.
- Botón **Iniciar sesión** → `/login`.
- Tras autenticarse → `/panel` (protegido por `AuthGuard`).
- El **interceptor** añade el token JWT a cada petición automáticamente y, si
  el backend responde 403, avisa "NO TIENES PERMISOS!".

### Estructura (convención del curso)

```
src/app/
├─ services/login-service.ts       # POST /authenticate, lee token del header Authorization
├─ interceptor/login-interceptor.ts# añade Bearer token, maneja 403
├─ guards/auth-guard.ts            # protege rutas si hay token
├─ model/  request-dto.ts, response-dto.ts
├─ componente/
│  ├─ login-component/             # formulario de login (ReactiveForms)
│  └─ panel-component/             # área protegida + prueba de endpoints
├─ components/                     # secciones de la landing (navbar, hero, etc.)
└─ pages/landing.component.ts
```

> El frontend apunta a `http://localhost:8080/api`
> (`src/environments/environment.ts`, variable `apiURL`).

## Orden recomendado para probar

1. Levanta el **backend**: `./mvnw spring-boot:run`.
2. Levanta el **frontend**: `ng serve`.
3. http://localhost:4200 → *Iniciar sesión* → `admin` / `admin123`.
4. En el panel, prueba **GET /api/admin** (funciona con admin) y observa cómo
   con el usuario `usuario` el endpoint admin devuelve 403.

---

## Cambios recientes (HUs)

- **Ingreso de datos como USER:** al registrarse desde `/registro`, ahora se
  crea automáticamente la credencial de seguridad (rol `ROLE_USER`, username =
  email). Así el usuario puede iniciar sesión con su email y contraseña, y como
  usuario autenticado puede ingresar/editar perfiles de adultos mayores.
- **Estado de salud (desplegable):** el formulario de adulto mayor usa una lista
  desplegable con: Saludable, Con observaciones, Requiere atención, Crítico.
- **Datos incompletos:** al intentar registrar (usuario o perfil de adulto) con
  campos vacíos, el mensaje indica exactamente qué campos faltan, por ejemplo:
  *"Datos incompletos. Revise: Email, Teléfono"*.

> Para iniciar sesión como USER: regístrate en `/registro`, luego entra en
> `/login` usando tu **email** como usuario y tu contraseña.

## Arreglo: ingreso de adulto mayor (admin / usuario)

- El alta de perfil (`POST /api/adultos-mayores`) ahora ignora cualquier id
  entrante, de modo que siempre crea un registro nuevo sin conflictos.
- El backend ya no enmascara los errores: si faltan campos responde 400 con el
  campo concreto; si hay un fallo interno responde 500 con el motivo real
  (antes todo decía "Información incompleta", lo que confundía).
- El token JWT ahora dura **8 horas** (antes 20 min), evitando que la sesión
  caduque mientras se ingresan datos.
- El interceptor distingue **401** (sesión expirada → redirige al login con
  aviso) de **403** (sin permiso). Tanto `admin` como un usuario registrado
  pueden crear y editar perfiles de adultos mayores.

## Arreglo CORS (preflight) — ingreso de adulto mayor

Causa del error al guardar: el navegador envía una petición **OPTIONS**
(preflight CORS) antes del POST/PUT, y esa petición no llevaba token, por lo
que la seguridad la rechazaba (401/403) y el navegador bloqueaba la petición
real (se veía como un alert de error).

Solución:
- Se permite explícitamente el preflight: `OPTIONS /**` → `permitAll()`.
- La configuración de CORS queda centralizada en el `CorsFilter` global
  (se quitaron los `@CrossOrigin` de los controllers de negocio para no
  duplicar las cabeceras CORS).

Con esto, tanto `admin` como un usuario registrado pueden crear y editar
perfiles de adultos mayores.

## Nuevas funcionalidades (frontend)

- **Gráfico de barras de usuarios registrados:** nuevo tab **Estadísticas** en el
  panel. Muestra un gráfico de barras (SVG, sin librerías externas) con un
  **selector** para agrupar los usuarios por:
    - Estado (Activo / Inactivo)
    - Mes de registro
    - Rol
  El gráfico se alimenta de `GET /api/usuarios`.

- **Modificar visitas ingresadas:** cada visita del listado tiene ahora un botón
  **✏️ Editar** que abre el formulario precargado. Permite cambiar fecha/hora,
  duración, prioridad, observaciones y el **estado de la visita**
  (Pendiente / Confirmada / Realizada / Cancelada), guardando con
  `PUT /api/visitas/{id}`.

> Ambas funciones están disponibles tanto para `admin` como para usuarios
> registrados (los endpoints solo requieren estar autenticado).
