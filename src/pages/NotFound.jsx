import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <main className="text-center px-4 py-20">

      <h1 className="text-7xl font-bold text-blue-600">
        404
      </h1>

      <h2 className="text-2xl font-semibold mt-4">
        Página no encontrada
      </h2>

      <p className="text-slate-600 mt-4 mb-8">
        La página que estás buscando no existe.
      </p>

      <Link
        to="/"
        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition-colors"
      >
        Volver al inicio
      </Link>

    </main>
  )
}

export default NotFound