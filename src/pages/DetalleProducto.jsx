import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'

function DetalleProducto() {

    const { id } = useParams()

    const [producto, setProducto] = useState(null)
    const [cargando, setCargando] = useState(true)
    const [error, setError] = useState("")

    useEffect(() => {

    const cargarProducto = async () => {

      setCargando(true)
      setError("")

      try {

        const respuesta = await fetch(
          `https://dummyjson.com/products/${id}`
        )

        if (!respuesta.ok) {
          throw new Error("No se pudo obtener el producto")
        }

        const datos = await respuesta.json()

        setProducto(datos)

      } catch (error) {

        setError(error.message)

      } finally {

        setCargando(false)

      }

    }

    cargarProducto()

  }, [id])



    return (
 <main className="max-w-5xl mx-auto px-4 py-10">

      <Link
        to="/productos"
        className="inline-block text-blue-600 hover:text-blue-800 font-semibold mb-6"
      >
        ← Volver al catálogo
      </Link>

      {cargando && (
        <p className="text-center text-slate-600">
          Cargando producto...
        </p>
      )}

      {!cargando && error && (
        <p className="text-red-600 text-center">
          {error}
        </p>
      )}

      {!cargando && !error && producto && (

        <section className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-white rounded-2xl shadow-md p-6">

          <img
            src={producto.thumbnail}
            alt={producto.title}
            className="w-full h-80 object-contain"
          />

          <div>

            <h1 className="text-3xl font-bold text-slate-800 mb-4">
              {producto.title}
            </h1>

            <p className="text-slate-600 mb-4">
              {producto.description}
            </p>

            <p className="text-2xl font-bold text-blue-600 mb-4">
              Precio: ${producto.price}
            </p>

            <p className="text-slate-700 mb-2">
              Categoría: {producto.category}
            </p>

            <p className="text-slate-700 mb-4">
              Stock: {producto.stock}
            </p>

            {
              producto.stock > 0 ? (
                <p className="text-green-600 font-semibold">
                  Disponible
                </p>
              ) : (
                <p className="text-red-600 font-semibold">
                  Sin stock
                </p>
              )
            }

          </div>

        </section>

      )}

    </main>
    )
}

export default DetalleProducto