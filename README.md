# Quiniela API

Backend de la App 0 - Quiniela México.

## Stack

- Node.js 20.19.4
- Express
- TypeScript
- MongoDB 6.0.20
- Mongoose
- JWT
- bcrypt

## Objetivo

Crear una API REST para:

- Registrar usuarios
- Iniciar sesión
- Crear una participación en la quiniela
- Consultar la participación del usuario autenticado

## Puerto sugerido

```txt
3000
```

Base de datos sugerida
mongodb://localhost:27017/quiniela_mexico

EOF


---

## 4. Crear `.gitignore` del backend

```bash id="bgtchc"
cat > app-00-quiniela-mexico/quiniela-api/.gitignore <<'EOF'
node_modules
dist
.env
.env.local
coverage
.DS_Store
npm-debug.log*
yarn-debug.log*
yarn-error.log*
