import { useNavigate } from "react-router-dom"
import { useForm } from "react-hook-form"
import { useContext } from "react"
import { AuthContext } from "../context/AuthContext"

const Login = () => {

    const {iniciarSesion} = useContext(AuthContext)

    const navigate = useNavigate()

    const { register, handleSubmit, formState: { errors } } = useForm()

    const manejarLogin = (datos) => {
        iniciarSesion({
            email: datos.email
        })
        navigate("/perfil")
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

                <form noValidate onSubmit={handleSubmit(manejarLogin)} className="space-y-4">
                    <div className="space-y-1.5">
                        <input
                            type="email"
                            placeholder="Ingrese su email"
                            className="w-full px-4 py-2.5 text-sm sm:text-base text-slate-900 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:bg-white transition placeholder:text-slate-400"
                            {...register("email", {
                                required: "El correo electronico es obligatorio",
                                pattern: {
                                    value: /^\S+@\S+\.\S+$/,
                                    message: "Ingresa un correo electronico valido"
                                }
                            })}
                        />
                        {errors.email && (
                            <p className="text-red-600 text-xs sm:text-sm font-medium">
                                {errors.email.message}
                            </p>
                        )}
                    </div>

                    <div className="space-y-1.5">
                        <input
                            type="password"
                            placeholder="Ingrese una contraseña"
                            className="w-full px-4 py-2.5 text-sm sm:text-base text-slate-900 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:bg-white transition placeholder:text-slate-400"
                            {...register("password", {
                                required: "La contraseña es obligatoria",
                                minLength: {
                                    value: 6,
                                    message: "La contraseña debe tener al menos 6 caracteres"
                                },
                                pattern: {
                                    value: /^(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9\s]).+$/,
                                    message: "Debe incluir al menos una mayúscula, un número y un carácter especial"
                                }
                            })}
                        />
                        {errors.password && (
                            <p className="text-red-600 text-xs sm:text-sm font-medium">
                                {errors.password.message}
                            </p>
                        )}
                    </div>

                    <button
                        type="sumbit"
                        className="w-full py-2.5 px-4 bg-slate-900 hover:bg-slate-800 active:bg-slate-950 text-white font-semibold text-sm sm:text-base rounded-lg shadow-sm transition cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                    >
                        Ingresar
                    </button>
                </form>
            </div>
        </section>
    )
}

export default Login