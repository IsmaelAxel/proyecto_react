import { NavLink } from 'react-router-dom'

function Navbar() {
    return (
        <nav className="bg-slate-900 text-white px-6 py-4">

            <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">

                <h2 className="text-xl font-bold">
                    Mi catálogo
                </h2>

                <div className="flex flex-wrap justify-center gap-6">

                    <NavLink to="/" end className={({ isActive }) => isActive ? "text-blue-400 font-bold" : "text-white hover:text-blue-300"}>
                        Inicio
                    </NavLink>

                    <NavLink to="/productos" end className={({ isActive }) => isActive ? "text-blue-400 font-bold" : "text-white hover:text-blue-300"}>
                        Productos
                    </NavLink>

                    <NavLink to="/contacto" end className={({ isActive }) => isActive ? "text-blue-400 font-bold" : "text-white hover:text-blue-300"}>
                        Contacto
                    </NavLink>

                    <NavLink to="/login">
                        Login
                    </NavLink>

                    <NavLink to="/perfil">
                        Perfil
                    </NavLink>

                </div>

            </div>

        </nav>
    )
}

export default Navbar