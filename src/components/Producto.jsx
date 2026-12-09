function Producto({nombre, precio, stock, imagen}) {
    return(
        <article className="card">
          <img src={imagen} alt={nombre} className="imagen-producto"/>
            <h2>{nombre}</h2>
            <p>Precio: ${precio}</p>
            {
                stock > 0 ? <p className="disponible">Disponible</p> : <p className="sin-stock">Sin stock</p>
            }
        </article>
    )
}

export default Producto;