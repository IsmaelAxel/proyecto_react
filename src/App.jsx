import AppRouter from './routes/AppRouter.jsx'
import { useState } from 'react'

function App() {
  const [usuario, setUsuario] = useState(null)
  
    const iniciarSesion = (datosUsuario) => {
      setUsuario(datosUsuario)
    }

    const cerrarSesion = () => {
      setUsuario(null)
    }
  return (
    <AppRouter usuario={usuario} iniciarSesion={iniciarSesion} cerrarSesion={cerrarSesion}/>
  )
}

export default App