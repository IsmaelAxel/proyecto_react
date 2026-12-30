import { useState } from "react";
import { AuthContext } from "./AuthContext.js";
import bcrypt from "bcryptjs";

function AuthProvider({children}) {
  const [usuario, setUsuario] = useState(null)
  
    const iniciarSesion = (datosUsuario) => {
      setUsuario(datosUsuario)
    }

    const cerrarSesion = () => {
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