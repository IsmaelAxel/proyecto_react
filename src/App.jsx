// Paso 1: Importamos el hook useState para guardar y actualizar el texto del buscador
import { useState } from 'react'
// Paso 2: Importamos los estilos principales del componente App
import './App.css'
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
    <main className="catalogo-principal">
      {/* Título principal de la página */}
      <h1 className="titulo-catalogo">Catalogo de productos</h1>
      {/* Paso 7: Input controlado; muestra el valor de "busqueda" y lo actualiza en cada tecla */}
      <input
        type="text"
        className="buscador-productos"
        placeholder='Ingresa tu producto...'
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
      />

      {/* Paso 8: Renderizamos ProductosAPI pasándole "busqueda" como prop para que filtre los resultados */}
      <section className="contenedor-productos">
        <ProductosAPI busqueda={busqueda}/>
      </section>
    </main>

  )

}

// Paso 9: Exportamos App para que main.jsx lo monte en el DOM
export default App;
