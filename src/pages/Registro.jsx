import { useNavigate, Link } from "react-router-dom"
import { useForm } from "react-hook-form"
import { useContext } from "react"
import { AuthContext } from "../context/AuthContext"

function Registro(){
    const {registrarUsuario} = useContext(AuthContext)

    const navigate = useNavigate()

    
    const { register, handleSubmit, getValues, setError, formState: { errors, isSubmitting } } = useForm()

    const manejarRegistro = async (datos) => {
        try{
            await registrarUsuario(datos)

            navigate("/login")
        }catch(error){
            setError("root.general", {
                message: error.message
            })
        }
    }
     
    return (

        <section className="min-h-screen flex items-center justify-center bg-slate-300 px-4 py-8">

            <article className="w-full max-w-md bg-white rounded-2xl shadow-lg p-6 sm:p-8 space-y-6">

                <h1 className="text-3xl font-bold text-center">
                    Crear cuenta
                </h1>

                <form
                    noValidate
                    onSubmit={handleSubmit(manejarRegistro)}
                    className="space-y-4"
                >

                    {/* Nombre */}

                    <div>

                        <label htmlFor="nombre">
                            Nombre
                        </label>

                        <input
                            id="nombre"
                            type="text"
                            className= "w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            {...register("nombre", {
                                required: "El nombre es obligatorio",
                                validate: (valor) =>
                                    valor.trim() !== "" ||
                                    "Ingresa un nombre válido"
                            })}
                        />

                        {errors.nombre && (
                            <p className="text-red-600 text-sm">
                                {errors.nombre.message}
                            </p>
                        )}

                    </div>

                    {/* Apellido */}

                    <div>

                        <label htmlFor="apellido">
                            Apellido
                        </label>

                        <input
                            id="apellido"
                            type="text"
                            className= "w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            {...register("apellido", {
                                required: "El apellido es obligatorio",
                                validate: (valor) =>
                                    valor.trim() !== "" ||
                                    "Ingresa un apellido válido"
                            })}
                        />

                        {errors.apellido && (
                            <p className="text-red-600 text-sm">
                                {errors.apellido.message}
                            </p>
                        )}

                    </div>

                    {/* Correo */}

                    <div>

                        <label htmlFor="email">
                            Correo electrónico
                        </label>

                        <input
                            id="email"
                            type="email"
                            className= "w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            {...register("email", {
                                required: "El correo es obligatorio",
                                pattern: {
                                    value: /^\S+@\S+\.\S+$/,
                                    message: "Ingresa un correo válido"
                                }
                            })}
                        />

                        {errors.email && (
                            <p className="text-red-600 text-sm">
                                {errors.email.message}
                            </p>
                        )}

                    </div>

                    {/* Contraseña */}

                    <div>

                        <label htmlFor="password">
                            Contraseña
                        </label>

                        <input
                            id="password"
                            type="password"
                            autoComplete="new-password"
                            className= "w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            {...register("password", {
                                required: "La contraseña es obligatoria",
                                minLength: {
                                    value: 6,
                                    message: "Mínimo 6 caracteres"
                                },
                                pattern: {
                                    value: /^(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9\s]).+$/,
                                    message: "Debe incluir una mayúscula, un número y un carácter especial"
                                }
                            })}
                        />

                        {errors.password && (
                            <p className="text-red-600 text-sm">
                                {errors.password.message}
                            </p>
                        )}

                    </div>

                    {/* Confirmar contraseña */}

                    <div>

                        <label htmlFor="confirmarPassword">
                            Confirmar contraseña
                        </label>

                        <input
                            id="confirmarPassword"
                            type="password"
                            autoComplete="new-password"
                            className= "w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            {...register("confirmarPassword", {
                                required: "Debes confirmar tu contraseña",
                                validate: (valor) =>
                                    valor === getValues("password") ||
                                    "Las contraseñas no coinciden"
                            })}
                        />

                        {errors.confirmarPassword && (
                            <p className="text-red-600 text-sm">
                                {errors.confirmarPassword.message}
                            </p>
                        )}

                    </div>

                    {/* Errores generales */}

                    {errors.root?.general && (
                        <p className="text-red-600 text-sm">
                            {errors.root.general.message}
                        </p>
                    )}

                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-slate-900 hover:bg-slate-800 text-white py-3 rounded-lg transition cursor-pointer disabled:opacity-50"
                    >
                        {isSubmitting
                            ? "Creando cuenta..."
                            : "Registrarse"}
                    </button>

                </form>

                <p className="text-center text-sm">

                    ¿Ya tenés una cuenta?{" "}

                    <Link
                        to="/login"
                        className="text-blue-600 hover:underline"
                    >
                        Iniciar sesión
                    </Link>

                </p>

            </article>

        </section>
    )

}

export default Registro