# Aplicación de Personajes con React + Vite: Explorando Consumo de APIs y Datos Locales

Esta aplicación web, desarrollada con React y Vite, sirve como un ejemplo práctico para explorar diferentes estrategias de manejo de datos en una aplicación frontend. Demuestra cómo integrar datos desde una API externa y cómo gestionar datos locales, todo ello presentado de manera interactiva y visualmente atractiva.

El proyecto incluye dos implementaciones principales para ilustrar estos conceptos:

-   `_App.jsx`: **Gestión de Datos Locales** - Utiliza datos almacenados directamente en `/data/personajes.json`. Ideal para entender cómo trabajar con conjuntos de datos estáticos o simulados.
-   `App.jsx`: **Consumo de API Externa** - Se conecta a la [Dragon Ball API](https://dragon-ball-api.com/) para obtener datos en tiempo real y los gestiona utilizando el almacenamiento local (localStorage) del navegador para persistencia.

## Características Destacadas

-   **Consumo de APIs REST**: Demostración práctica de cómo realizar llamadas a APIs externas y procesar sus respuestas.
-   **Gestión de Datos Locales**: Implementación de carga y manipulación de datos desde un archivo JSON local.
-   **Visualización de Personajes**: Interfaz dinámica para mostrar personajes en tarjetas individuales.
-   **Persistencia de Datos**: Uso de `localStorage` para mantener el estado de la aplicación y los datos obtenidos de la API.
-   **Interfaz Moderna y Responsive**: Diseño adaptable para una experiencia de usuario consistente en diferentes dispositivos.
-   **Desarrollo Rápido con Vite**: Aprovecha las ventajas de Vite para un entorno de desarrollo ágil y eficiente con Hot Module Replacement (HMR).

## Estructura del Proyecto

```
src/
  ├── componentes/    # Componentes React reutilizables (e.g., Tarjeta.jsx para personajes)
  │   └── Tarjeta.jsx # Componente de tarjeta de personaje
  ├── data/          # Archivos de datos locales y configuraciones
  │   ├── personajes.js
  │   └── personajes.json
  ├── utils/         # Utilidades y funciones auxiliares (e.g., para llamadas a API y almacenamiento)
  │   ├── almacenamiento.js
  │   └── llamadas.js
  └── assets/        # Recursos estáticos (imágenes, iconos, etc.)
```

## Instalación

Para poner en marcha el proyecto en tu entorno local:

1.  Clona este repositorio:
    ```bash
    git clone <URL_DEL_REPOSITORIO>
    ```
2.  Navega al directorio del proyecto:
    ```bash
    cd fs-1-tt-31
    ```
3.  Instala las dependencias necesarias:
    ```bash
    npm install
    ```

## Scripts Disponibles

-   `npm run dev`: Inicia el servidor de desarrollo local con Vite.
-   `npm run build`: Compila la aplicación para su despliegue en producción.
-   `npm run lint`: Ejecuta ESLint para analizar el código y asegurar su calidad y consistencia.

## Tecnologías Principales

-   **React**: Biblioteca de JavaScript para construir interfaces de usuario.
-   **Vite**: Herramienta de construcción frontend de próxima generación.
-   **ESLint**: Para mantener un código limpio y libre de errores.
-   **CSS Moderno**: Estilos y diseño responsivo.

## APIs y Estrategias de Datos

-   **Dragon Ball API (Consumo en Tiempo Real)**: Integración con una API externa para obtener datos dinámicamente, con persistencia a través de `localStorage`.
-   **ws.php (API Local)**: Un script PHP que actúa como un endpoint de API local, sirviendo datos de publicaciones de Dragon Ball en formato JSON.

## Ejemplos prácticos incluidos en el repositorio

A continuación se describen los archivos de ejemplo que acompañan al proyecto y cómo usarlos brevemente:

- `ejemplo_fetch.js`
  - Propósito: muestra dos formas de usar `fetch`: una con `then/catch` y otra con `async/await`.
  - Detalles: intenta leer desde `http://localhost/fs-1-tt-32/ws.php`. En la versión con `async/await` captura errores y escribe el mensaje de error en `registrando.log` usando `node:fs/promises`.
  - Uso rápido: ejecutar en un entorno Node moderno (o leerlo como referencia). Si quieres probarlo desde Node, ejecuta el script con `node ejemplo_fetch.js` (asegúrate de que `ws.php` esté accesible).

- `funcion_asincrona.js`
  - Propósito: contiene una función reutilizable `pedirDatos(url, tipoDato)` que solicita una URL y devuelve `JSON` o `TEXT` según el segundo argumento.
  - Detalles: la función hace `fetch(url)` y, dependiendo de `tipoDato`, resuelve con `consulta.json()` o `consulta.text()`. El archivo incluye un ejemplo de uso con `pedirDatos(url, "TEXT").then(...)` y manejo de errores con `catch`.
  - Uso rápido: útil para reutilizar en otros módulos o para entender patrones `async/await` con distintos tipos de respuesta.

- `src/paginas/Contacto.jsx`
  - Propósito: componente React que implementa un formulario de contacto y consume un endpoint local en `http://localhost:3001/datos`.
  - Flujo principal:
    1. El formulario usa `useId()` para los nombres de los campos y `FormData` para leerlos.
    2. Construye un objeto `formulario` con `userId`, `title` y `body` y lo envía vía `fetch` con `POST` en formato JSON.
    3. Tras el envío, realiza una consulta `GET` a la misma URL para actualizar la lista de mensajes y los guarda en el estado `mensajes`.
    4. Muestra los mensajes mapeando `m.titulo` y `m.cuerpo` en la interfaz (nota: el backend de ejemplo puede devolver `title`/`body`, por lo que en algunos casos habrá que adaptar las claves o normalizar los datos).
  - Observaciones:
    - El envío se realiza con el header `Content-Type: application/json; charset=UTF-8` y el cuerpo como `JSON.stringify(formulario)`.
    - El componente también utiliza `useRef` para acceder y modificar los valores de los inputs después del envío.

Notas adicionales y recomendaciones

- Servidor de ejemplo (Node): en la carpeta `servidor/` hay un servidor Node sencillo que expone `/datos` en el puerto `3001`. Puedes iniciarlo con `node server.js` o añadiendo el script `start` en `servidor/package.json` y ejecutar `npm start` desde esa carpeta.

- Endpoints y pruebas básicas (curl):
  - Obtener datos desde el servidor Node:
    curl http://localhost:3001/datos
  - Enviar un POST de prueba al servidor Node:
    curl -X POST -H "Content-Type: application/json" -d '{"title":"Hola","body":"Contenido de prueba"}' http://localhost:3001/datos
  - Probar `ws.php` (si está configurado en tu entorno Apache):
    curl http://localhost/fs-1-tt-32/ws.php

- Logs de depuración: si un `fetch` falla en `ejemplo_fetch.js`, el error se registra en `registrando.log`. También existe `registro_errores.log` en el repositorio que puede contener otros mensajes relevantes.

## Contribución

Las contribuciones son bienvenidas. Por favor, asegúrate de seguir las convenciones de código existentes y de actualizar las pruebas si es necesario.

## Licencia

Este proyecto está bajo la Licencia MIT.

---
Desarrollado con ❤️ usando React + Vite
