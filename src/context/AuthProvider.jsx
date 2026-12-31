import { useState } from "react";
import { AuthContext } from "./AuthContext.js";
import bcrypt from "bcryptjs";

function AuthProvider({children}) {
  const [usuario, setUsuario] = useState(() => {
    try {
        return JSON.parse(
            localStorage.getItem("usuario")
        ) || null
    }catch{
        return null
    }
  })
  
    const iniciarSesion = async (datos) => {
      const usuarios = obtenerUsuarios()
      const email = datos.email.trim().toLowerCase()

      const usuarioEncontrado = usuarios.find((usuario) => {
        return usuario.email === email
      })

      if(!usuarioEncontrado || !usuarioEncontrado.passwordHash){
        throw new Error("Correo o contraseña incorrecta")
      }


      const passwordCorrecta = await bcrypt.compare(
        datos.password, usuarioEncontrado.passwordHash
      )

      
      if(!passwordCorrecta){ 
        throw new Error("Correo o contraseña incorrecta")    
      }

      const usuarioLogueado = {
        id: usuarioEncontrado.id,
        nombre: usuarioEncontrado.nombre,
        apellido: usuarioEncontrado.apellido,
        email: usuarioEncontrado.email
      }

      localStorage.setItem(
        "usuario",
        JSON.stringify(usuarioLogueado)
      )

      setUsuario(usuarioLogueado)
    }


    const cerrarSesion = () => {
    localStorage.removeItem("usuario")
      setUsuario(null)
    }

    const obtenerUsuarios = () => {
        return JSON.parse(
            localStorage.getItem("usuarios")
        ) || []
    }

    const registrarUsuario = async (datos) => {
        const usuarios = obtenerUsuarios()

        const email = datos.email.trim().toLowerCase()

        const usuarioExistente = usuarios.find((usuario) => {
            return usuario.email === email
        })

        if(usuarioExistente) {
            throw new Error("El correo ya se encuentra registrado")
        }

        if(datos.password !== datos.confirmarPassword) {
            throw new Error("Las contraseñas no coinciden")
        }

        const passwordHash = await bcrypt.hash(
            datos.password, 10
        )
        
        const nuevoUsuario = {
            id: crypto.randomUUID(),
            nombre: datos.nombre.trim(),
            apellido: datos.apellido.trim(),
            email: email,
            passwordHash: passwordHash
        }

        usuarios.push(nuevoUsuario)

        localStorage.setItem(
            "usuarios", JSON.stringify(usuarios)
        )
    }

  return (
        <AuthContext.Provider value={{usuario, iniciarSesion, cerrarSesion, registrarUsuario}}>
            {children}
        </AuthContext.Provider>
  )
}

export default AuthProvider