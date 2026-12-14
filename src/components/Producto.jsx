// Paso 1: Definimos el componente Producto y desestructuramos las props que recibe desde ProductosAPI
function Producto({nombre, precio, stock, imagen}) {
    // Paso 2: Retornamos la estructura JSX que representa una tarjeta individual de producto
    return(
        // Contenedor principal de la tarjeta con la clase CSS "card"
        <article className="card">
          {/* Paso 3: Mostramos la imagen del producto usando la URL recibida y su nombre como texto alternativo */}
          <img src={imagen} alt={nombre} className="imagen-producto"/>
            {/* Paso 4: Mostramos el nombre del producto como título de la tarjeta */}
            <h2>{nombre}</h2>
            {/* Paso 5: Mostramos el precio del producto */}
            <p>Precio: ${precio}</p>
            {
                // Paso 6: Evaluamos el stock con un operador ternario: si es mayor a 0 muestra "Disponible", si no "Sin stock"
                stock > 0 ? <p className="disponible">Disponible</p> : <p className="sin-stock">Sin stock</p>
            }
        </article>
    )
}

// Paso 7: Exportamos Producto por defecto para importarlo en ProductosApi.jsx
export default Producto;
