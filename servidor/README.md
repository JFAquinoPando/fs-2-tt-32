# Servidor de ejemplo (Node.js)

Servidor HTTP muy simple incluido en este proyecto. Expone un pequeño API en memoria para pruebas y demostraciones.

Requisitos

- Node.js 16+ (o compatible)

Instalación y ejecución

1. (Opcional) Instala dependencias si las hubiera:

   npm install

2. Ejecuta el servidor:

   node server.js

   (Opcional) Para facilitar, puedes añadir en `package.json` el script:

   "start": "node server.js"

   y luego ejecutar `npm start`.

Descripción

- El servidor escucha en el puerto 3001.
- Responde a peticiones CORS (Access-Control-Allow-Origin: *).

Endpoints

- GET /
  - Respuesta: texto indicando que el endpoint es `/datos`.

- GET /datos
  - Respuesta: 200 JSON con un array de objetos guardados en memoria.

- POST /datos
  - Espera un cuerpo JSON con las claves `title` y `body`.
  - Crea un objeto en memoria y responde con 201 y el objeto guardado.

- OPTIONS /*
  - Responde 204 para preflight CORS.

Ejemplos (curl)

Obtener datos:

  curl http://localhost:3001/datos

Enviar un nuevo dato:

  curl -X POST -H "Content-Type: application/json" \
    -d '{"title":"Hola","body":"Contenido de prueba"}' \
    http://localhost:3001/datos

Notas

- Los datos se almacenan solo en memoria (array `datos` en `server.js`). Al reiniciar el servidor se pierden.
- Este servidor es para desarrollo y pruebas; no usar en producción sin mejoras de seguridad y persistencia.
