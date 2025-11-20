import { useId, useState, useRef } from "react"
import { Menu } from "../componentes/Menu"

export const Contacto = () => {
    const urlAPI = "http://localhost:3001/datos";//"https://jsonplaceholder.typicode.com/posts"
    const nombre = useId()
    const mensaje = useId()

    const inputNombre = useRef("")
    const inputMensaje = useRef("")

    const [mensajes, setMensajes]= useState([])


    const handleSubmit = async (evento) => {

        evento.preventDefault();

        const usar = new FormData(evento.target)

        const formulario = {
            "userId" : 1,
            "title": usar.get(nombre),
            "body": usar.get(mensaje),

        }

        const enviar = new FormData()
        for (const key in formulario) {
           enviar.append(key, formulario[key] )
        }

        const envio = await fetch(urlAPI, {
            method: "POST",
            body: /* enviar */ JSON.stringify(formulario),
            headers: {
                "Content-Type": "application/json; charset=UTF-8"
            }
        })

        const { titulo, cuerpo } = await envio.json()

        const consulta =await fetch(`${urlAPI}`, { method: "GET" })
        const datos = await consulta.json()
        console.log({datos});
        setMensajes(datos)
        inputNombre.current.value = "Hola"
        inputMensaje.current.value = "Hola"
        //evento.target.reset()
        

        
    }

    return <>
    <Menu />
    <h1>Página de contacto</h1>
    <form action="/" onSubmit={handleSubmit} method="post" style={
        {flexDirection: "column"}
    }>
        <label htmlFor="correo">Titulo</label>
        <input type="text" name={nombre} ref={inputNombre} id="correo" placeholder="pando@correo.net" required />
        
        <label htmlFor="mensaje">Escribe tu consulta</label><br />
        <textarea name={mensaje} ref={inputMensaje} id="mensaje" placeholder="Me encantan los cursos, pero tengo dudas..." required ></textarea>
        
        <button>Enviar</button>
    </form>
    <div>
        {
            mensajes.map(
                m => {
                    return <div style={{
                        fontFamily: "monospace",
                        backgroundColor: "black",
                        borderRadius: "16px",
                        minHeight: "5lh",
                        padding: "16px",
                        marginBottom: "32px"
                    }}>
                        {m.titulo}
                        <hr />
                        {m.cuerpo}
                    </div>
                }
            )
        }
    </div>
    </>
}