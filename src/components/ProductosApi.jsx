// Paso 1: Importamos useEffect (para consultar la API al montar) y useState (para guardar datos y estados)
import { useEffect, useState } from "react";
// Paso 2: Importamos el componente Producto para dibujar cada tarjeta del listado
import Producto from "./Producto";

// Paso 3: Definimos ProductosAPI y recibimos por props el texto "busqueda" desde App.jsx
function ProductosAPI({busqueda}) {

    // Paso 4: Creamos los estados necesarios:
    // - productosAPI: guarda el arreglo de productos traídos desde la API
    // - cargando: indica si la petición sigue en curso (arranca en true)
    // - error: guarda un mensaje en caso de que falle la consulta
    const [productosAPI, setProductosAPI] = useState([])
    const [cargando, setCargando] = useState(true)
    const [error, setError] = useState("")

    // Paso 5: Usamos useEffect con [] para ejecutar la carga de productos una sola vez al montar el componente
    useEffect(() => {
        // Paso 5.1: Definimos una función asíncrona para consultar la API con fetch y await
        const cargarProductos = async () => {
            try {
                // Realizamos la petición HTTP a la API externa
                const respuesta = await fetch("https://dummyjson.com/products")
                // Si la respuesta no es exitosa (ej. error 404 o 500), lanzamos un error manual
                if (!respuesta.ok) {
                    throw new Error("No se pudieron obtener los productos")
                }
                // Convertimos la respuesta a JSON
                const datos = await respuesta.json()

                // Guardamos el arreglo de productos en el estado
                setProductosAPI(datos.products)
            }catch(error){
                // Paso 5.2: Si ocurrió algún error de red o de respuesta, guardamos su mensaje
                setError(error.message)
            }finally{
                // Paso 5.3: Tanto si salió bien como si falló, apagamos el indicador de carga
                setCargando(false)
            }
        }

        // Paso 5.4: Ejecutamos la función de carga
        cargarProductos()

    }, [])

  // Paso 6: Filtramos los productos de la API según lo que escribió el usuario en "busqueda"
  const productosFiltrados = productosAPI.filter((producto) => {
    // Pasamos título y búsqueda a minúsculas para que el filtro no distinga mayúsculas/minúsculas
    return producto.title
          .toLowerCase()
          .includes(busqueda.toLowerCase())
  })

   // Paso 7: Renderizamos la interfaz según el estado actual (cargando, error o lista lista para mostrar)
   return (
    <section className="seccion-productos-api">
        <h2>Productos desde una API</h2>

        {/* Paso 7.1: Mientras cargando sea true, mostramos un mensaje de espera */}
        {cargando && <p>Cargando productos...</p>}

        {/* Paso 7.2: Si hubo un error, mostramos el mensaje correspondiente */}
        {error && <p>{error}</p>}

        {/* Paso 7.3: Si terminó de cargar y no hubo errores, recorremos productosFiltrados y creamos un <Producto /> por cada ítem */}
        {!cargando && !error && (
            <div className="contenedor-productos">
                {productosFiltrados.map((producto) => (
                    <Producto
                        key={producto.id}
                        nombre={producto.title}
                        precio={producto.price}
                        stock={producto.stock}
                        imagen={producto.thumbnail}
                    />
                ))}
            </div>
        )}
    </section>
);
}

// Paso 8: Exportamos ProductosAPI para usarlo dentro de App.jsx
export default ProductosAPI;
