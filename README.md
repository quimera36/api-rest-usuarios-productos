# API REST Inicial

## Requisitos

Node.js v24.15.0
npm (incluido con Node.js)

Verificar versiones:

```bash
node -v
npm -v
```

## Instalación

```bash
npm install
```

## Ejecutar proyecto

```bash
npm run dev
```

## Endpoints

### Usuarios

```txt
GET /api/v1/users
GET /api/v1/users/:id
```

### Productos

```txt
GET /api/v1/products
GET /api/v1/products/:id
```

## Respuestas

Éxito:

```json
{
  "ok": true,
  "data": {}
}
```

Error:

```json
{
  "ok": false,
  "message": "Recurso no encontrado"
}
```

## Tecnologías utilizadas

* Node.js
* Express
* Nodemon

## Autor

Magdiel Sánchez Correa
