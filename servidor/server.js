import { createServer } from "node:http";

const datos = [
    {
        titulo: "El comienzo",
        cuerpo: "Todo comienza en el génesis"
    }
]

/* GET localhost:3001/datos ---> obtener todo el array/listado */
/* GET              /datos/1  ---> la información de la posición 1 */
/* POST             /datos ---> crea un nuevo objeto y lo guarda en "datos" */

const servidor = createServer(function (peticion, respuesta) {
    // Añadir cabeceras CORS para todas las respuestas
    respuesta.setHeader('Access-Control-Allow-Origin', '*');
    respuesta.setHeader('Access-Control-Allow-Methods', 'GET,POST,PUT,DELETE,OPTIONS');
    respuesta.setHeader('Access-Control-Allow-Headers', 'Content-Type,Authorization');

    // Responder a preflight requests
    if (peticion.method === 'OPTIONS') {
        respuesta.writeHead(204);
        return respuesta.end();
    }

    console.log(peticion.method, peticion.statusCode);

    if (peticion.url === "/" && peticion.method === "GET") {
        respuesta.end("El endpoint es /datos");
    }

    if (peticion.url === "/datos" && peticion.method === "GET") {
        respuesta.writeHead(200, { 'Content-Type': 'application/json' });
        respuesta.end(JSON.stringify(datos));
    }
    

    if (peticion.url === "/datos" && peticion.method === "POST") {
        let body = '';
        peticion.on('data', function (chunk) {
            body += chunk.toString();
        });

        
        peticion.on('end', function () {
            const {title: titulo, body: cuerpo} = JSON.parse(body)
            const guardar = {
                titulo: titulo,
                cuerpo: cuerpo,
                formulario: body
            };
            datos.push(guardar);
            respuesta.writeHead(201, { 'Content-Type': 'application/json' });
            respuesta.end(JSON.stringify(guardar));
        });
    }
    

})

servidor.listen(3001)