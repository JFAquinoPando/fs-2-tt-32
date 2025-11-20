const url = "http://localhost/fs-1-tt-32/ws.php"

async function pedirDatos(url, tipoDato) {
    const consulta = await fetch(url)
    if (tipoDato === "JSON") {
        return await consulta.json()
    }
    if( tipoDato === "TEXT"){
        return await consulta.text()
    }
}

const datos = pedirDatos(url, "TEXT").then(
    d => {
        console.log({d});
    }
).catch(
    function (errorPersonalizado2) {
        console.log(errorPersonalizado2.message);
    }
)
