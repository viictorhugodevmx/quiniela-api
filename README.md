# Quiniela API

Backend de la App 0 - Quiniela México, parte del Backend Node Expert Lab.

API REST para registrar usuarios, iniciar sesión, crear una participación en una quiniela deportiva y consultar tablero público.

## Stack

- Node.js 20.19.4
- Express
- TypeScript
- MongoDB 6.0.20
- Mongoose
- JWT
- bcrypt
- Helmet
- CORS
- Morgan

## Requisitos

- Node.js 20.19.4
- MongoDB 6.0.20 corriendo localmente
- npm

## Instalación

```bash
npm install
```

## Variables de entorno

Crear archivo .env:

PORT=3000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/quiniela_mexico
JWT_SECRET=dev_super_secret_quiniela
JWT_EXPIRES_IN=1d

# Scripts

npm run dev
npm run build
npm run start
npm run seed

# Ejecutar en desarrollo

npm run dev

Servidor esperado:

http://localhost:3000

# Ejecutar seed

npm run seed

El seed crea usuarios demo y participaciones demo.

Usuarios demo:

victor@app0.com / 123456
maricela@app0.com / 123456
ojo@app0.com / 123456
moncho@app0.com / 123456

# Nota: el seed borra todas las apuestas y recrea los usuarios demo por email.

Smoke test

Con el backend corriendo:

./scripts/smoke-test.sh

El smoke test valida:

Health check
Configuración del partido
Login
Perfil autenticado
Listado público de apuestas
Consulta de mi apuesta
Validación de apuesta duplicada
Endpoints
Health

GET /api/health

Respuesta esperada:

{
  "ok": true,
  "app": "quiniela-api",
  "message": "API is healthy",
  "database": "connected"
}

# Match config

GET /api/match

Devuelve la configuración base del partido:

Nombre del partido
Equipo objetivo
Rival
Montos permitidos
Periodos permitidos
Reglas

## Register

POST /api/auth/register

Body:

{
  "name": "Demo User",
  "email": "demo@app0.com",
  "password": "123456"
}
Login
POST /api/auth/login

Body:

{
  "email": "victor@app0.com",
  "password": "123456"
}

Respuesta:

{
  "message": "Login successful",
  "token": "...",
  "user": {
    "id": "...",
    "name": "Victor Hugo",
    "email": "victor@app0.com",
    "role": "USER"
  }
}
Auth me
GET /api/auth/me

Header:

Authorization: Bearer TOKEN
List public bets
GET /api/bets

Respuesta:

{
  "bets": [
    {
      "id": "...",
      "matchName": "México vs Ecuador",
      "goalHalf": "FIRST_HALF",
      "minute": 23,
      "amount": 50,
      "participant": {
        "id": "...",
        "name": "Victor Hugo",
        "email": "victor@app0.com"
      }
    }
  ]
}
Create bet
POST /api/bets

Header:

Authorization: Bearer TOKEN

Body:

{
  "goalHalf": "FIRST_HALF",
  "minute": 23,
  "amount": 50
}

Reglas:

goalHalf debe ser FIRST_HALF o SECOND_HALF
Si es FIRST_HALF, el minuto debe estar entre 1 y 45
Si es SECOND_HALF, el minuto debe estar entre 46 y 90
amount debe ser 50 o 100
Cada usuario solo puede tener una participación
My bet
GET /api/bets/me

Header:

Authorization: Bearer TOKEN
Flujo de autenticación
El usuario inicia sesión con email y password.
El backend valida credenciales con bcrypt.
El backend genera un JWT.
El cliente manda el token en el header Authorization.
El middleware valida el token y agrega req.user.
Arquitectura base
src/
  app.ts
  server.ts
  config/
    database.ts
    env.ts
  modules/
    auth/
    bets/
    match/
    users/
  routes/
    health.routes.ts
  shared/
    errors/
    middlewares/
    types/
    utils/
Conceptos aplicados
Separación server.ts / app.ts
Variables de entorno centralizadas
Conexión MongoDB con Mongoose
Modelos con Mongoose
Registro/login
Hash de passwords
JWT
Middleware de autenticación
Error handler global
AppError para errores de negocio
asyncHandler para rutas async
Populate en Mongoose
Seed de datos demo
Smoke test con curl
Colección Postman
