import { Link } from 'react-router-dom'

// Paso 1: Definimos el componente Producto y desestructuramos las props que recibe desde ProductosAPI
function Producto({ id, nombre, precio, stock, imagen }) {
  // Paso 2: Retornamos la estructura JSX que representa una tarjeta individual de producto
  return (
    // Contenedor principal de la tarjeta con estilos responsivos y transiciones
    <article className="group flex flex-col bg-white border border-slate-200/80 rounded-2xl p-4 sm:p-5 shadow-sm hover:shadow-xl hover:border-blue-200 hover:-translate-y-1.5 transition-all duration-300 ease-out animate-fade-in-up">
      {/* Paso 3: Mostramos la imagen del producto usando la URL recibida y su nombre como texto alternativo */}
      <div className="h-48 sm:h-52 w-full overflow-hidden rounded-xl bg-slate-50 mb-4 flex items-center justify-center p-2">
        <img
          src={imagen}
          alt={nombre}
          className="h-full w-full object-contain group-hover:scale-105 transition-transform duration-500 ease-out"
        />
      </div>
      {/* Paso 4: Mostramos el nombre del producto como título de la tarjeta */}
      <h2 className="text-base sm:text-lg font-semibold text-slate-800 line-clamp-2 mb-2 group-hover:text-blue-600 transition-colors duration-200">
        {nombre}
      </h2>
      {/* Paso 5: Mostramos el precio del producto */}
      <p className="text-lg sm:text-xl font-bold text-slate-900 mb-4">
        Precio: ${precio}
      </p>
      {
        // Paso 6: Evaluamos el stock con un operador ternario: si es mayor a 0 muestra "Disponible", si no "Sin stock"
        stock > 0 ? (
          <p className="mt-auto self-start inline-flex items-center gap-1.5 bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs sm:text-sm font-semibold transition-colors duration-200">
            <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
            Disponible
          </p>
        ) : (
          <p className="mt-auto self-start inline-flex items-center gap-1.5 bg-red-100 text-red-800 px-3 py-1 rounded-full text-xs sm:text-sm font-semibold transition-colors duration-200">
            <span className="h-2 w-2 rounded-full bg-red-500" />
            Sin stock
          </p>
        )
      }
      <Link
        to={`/producto/${id}`}
        className="block mt-4 bg-blue-600 hover:bg-blue-700 text-white text-center py-2 px-4 rounded-lg transition-colors"
      >
        Ver detalle
      </Link>
    </article>
  )
}

// Paso 7: Exportamos Producto por defecto para importarlo en ProductosApi.jsx
export default Producto;
