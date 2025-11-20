import { writeFile } from "node:fs/promises";

const url = "http://localhost/fs-1-tt-32/ws.php"

/*
FETCH con los Then y el Catch

const consulta = fetch(url).then(
    peticion => peticion.json()
).then(
    datos => {
        console.log("datos", datos);
        console.log("Esto se muestra?");
    }
).catch(
    function (errorPersonalizado) {
        console.log(errorPersonalizado.message);
    }
)
console.log(consulta); */

/* Fetch pero con el Async/Await */
let resultado = 0
try {
    const consulta2 =  await fetch(url, { method: "GET" })
    console.log(consulta2);
    resultado = 1
} catch (error) {
    writeFile("registrando.log", error.message, "utf8")
    resultado = 2
} finally {
    console.log("Un resultado por debajo", {resultado});
}

