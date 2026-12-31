import { useNavigate, Link } from "react-router-dom"
import { useForm } from "react-hook-form"
import { useContext } from "react"
import { AuthContext } from "../context/AuthContext"

const Login = () => {

    const {iniciarSesion} = useContext(AuthContext)

    const navigate = useNavigate()

    const { register, handleSubmit, formState: { errors } } = useForm()

    const manejarLogin = async (datos) => {
        try {

            await iniciarSesion(datos)

            navigate("/perfil")
            
        } catch (error) {
            setError("root.general", {
                message: error.message
            })
        }
    }

    return (
        <section className="min-h-[calc(100vh-4rem)] flex items-center justify-center bg-slate-300 px-4 py-8 sm:px-6 lg:px-8">
           <div className="w-full max-w-md bg-white rounded-2xl shadow-lg border border-slate-200 p-6 sm:p-8 space-y-6">

                <div className="text-center space-y-2">

                    <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                        Iniciar sesión
                    </h1>

                    <p className="text-sm sm:text-base text-slate-600">
                        Ingresá para acceder a tu perfil.
                    </p>

                </div>

                <form
                    noValidate
                    onSubmit={handleSubmit(manejarLogin)}
                    className="space-y-4"
                >

                    <div className="space-y-1.5">

                        <label htmlFor="email">
                            Correo electrónico
                        </label>

                        <input
                            id="email"
                            type="email"
                            placeholder="Ingrese su email"
                            className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                            {...register("email", {
                                required: "El correo electrónico es obligatorio",
                                pattern: {
                                    value: /^\S+@\S+\.\S+$/,
                                    message: "Ingresa un correo electrónico válido"
                                }
                            })}
                        />

                        {errors.email && (
                            <p className="text-red-600 text-sm">
                                {errors.email.message}
                            </p>
                        )}

                    </div>

                    <div className="space-y-1.5">

                        <label htmlFor="password">
                            Contraseña
                        </label>

                        <input
                            id="password"
                            type="password"
                            autoComplete="current-password"
                            placeholder="Ingrese su contraseña"
                            className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                            {...register("password", {
                                required: "La contraseña es obligatoria"
                            })}
                        />

                        {errors.password && (
                            <p className="text-red-600 text-sm">
                                {errors.password.message}
                            </p>
                        )}

                    </div>

                    {errors.root?.general && (
                        <p className="text-red-600 text-sm">
                            {errors.root.general.message}
                        </p>
                    )}

                    <button
                        type="submit"
                        className="w-full py-2.5 px-4 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-lg transition cursor-pointer disabled:opacity-50"
                    >
                        Ingresar
                    </button>

                </form>

                <p className="text-center text-sm">

                    ¿No tenés una cuenta?{" "}

                    <Link
                        to="/registro"
                        className="text-blue-600 hover:underline"
                    >
                        Registrate
                    </Link>

                </p>

            </div>
        </section>
    )
}

export default Login