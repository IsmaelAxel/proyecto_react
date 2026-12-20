// Paso 1: Importamos el hook useState para guardar y actualizar el texto del buscador
import { useState } from 'react'
// Paso 2: Importamos los estilos principales del componente App
// import './App.css'
// Importación heredada de Producto (actualmente lo renderiza ProductosAPI)
import Producto from "./components/Producto.jsx"
// Paso 3: Importamos el componente ProductosAPI, encargado de traer y filtrar los productos
import ProductosAPI from './components/ProductosApi.jsx'


// Paso 4: Definimos el componente raíz App de la aplicación
function App() {

  // Paso 5: Creamos el estado "busqueda" (inicia vacío "") para almacenar lo que escribe el usuario
  const [busqueda, setBusqueda] = useState("")

  // Paso 6: Retornamos la estructura JSX que se mostrará en pantalla
  return (
    // Contenedor principal del catálogo
    <main className="min-h-screen max-w-7xl mx-auto px-4 py-8 sm:px-6 md:px-8 md:py-12">
      {/* Título principal de la página */}
      <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent text-center mb-6 sm:mb-8 tracking-tight animate-fade-in-up">
        Catalogo de productos
      </h1>
      {/* Paso 7: Input controlado; muestra el valor de "busqueda" y lo actualiza en cada tecla */}
      <input
        type="text"
        className="block w-full max-w-xl mx-auto mb-8 sm:mb-10 bg-white border border-slate-300 shadow-sm hover:shadow-md px-4 py-3 rounded-xl text-slate-700 placeholder:text-slate-400 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 transition-all duration-300"
        placeholder='Ingresa tu producto...'
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
      />

      {/* Paso 8: Renderizamos ProductosAPI pasándole "busqueda" como prop para que filtre los resultados */}
        <ProductosAPI busqueda={busqueda}/>
    </main>

  )

}

// Paso 9: Exportamos App para que main.jsx lo monte en el DOM
export default App;
