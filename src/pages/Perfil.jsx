import { useContext } from "react"
import { AuthContext } from "../context/AuthContext"

const Perfil = () => {

  const {usuario, cerrarSesion} = useContext(AuthContext)
  
  return (
    <section className="min-h-[calc(100vh-4rem)] flex items-center justify-center bg-slate-300 px-4 py-8 sm:px-6 lg:px-8">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg border border-slate-200 p-6 sm:p-8 space-y-6">
        <div className="text-center space-y-2">
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            Mi perfil
          </h1>
          <p className="text-sm sm:text-base text-slate-500">
            Información de tu cuenta
          </p>
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-1">
          <span className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
            Correo
          </span>
          <p className="text-sm sm:text-base font-medium text-slate-800 break-all">
            {usuario.email}
          </p>
        </div>

        <button
          onClick={cerrarSesion}
          className="w-full py-2.5 px-4 bg-red-600 hover:bg-red-700 active:bg-red-800 text-white font-semibold text-sm sm:text-base rounded-lg shadow-sm transition cursor-pointer focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
        >
          Cerrar sesión
        </button>
      </div>
    </section>
  )
}

export default Perfil