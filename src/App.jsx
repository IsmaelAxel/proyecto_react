import { useState } from 'react'
import './App.css'
import Producto from "./components/Producto.jsx"


function App() {

  const productos = [
    { id: 1, nombre: "Teclado", precio: 85, stock: 1, imagen: "/images/teclado.jpeg"},
    { id: 2, nombre: "Mouse", precio: 25, stock: 0, imagen: "/images/mouse.jpeg"},
    { id: 3, nombre: "Monitor", precio: 180, stock: 1, imagen: "/images/monitor.jpg"},
    { id: 4, nombre: "Auricular", precio: 200, stock: 1, imagen: "/images/auricular.jpg"},
    { id: 5, nombre: "Webcam HD", precio: 55, stock: 1, imagen: "https://images.unsplash.com/photo-1628116709303-3c0db8f5a9aa?auto=format&fit=crop&w=800&q=80"},
    { id: 6, nombre: "Micrófono USB", precio: 95, stock: 1, imagen: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=800&q=80"},
    { id: 7, nombre: "Parlantes 2.1", precio: 110, stock: 0, imagen: "https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=800&q=80"},
    { id: 8, nombre: "Mousepad Gamer", precio: 22, stock: 1, imagen: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=800&q=80"},
    { id: 9, nombre: "Joystick inalámbrico", precio: 75, stock: 1, imagen: "https://images.unsplash.com/photo-1592840496694-26d035b52b48?auto=format&fit=crop&w=800&q=80"},
    { id: 10, nombre: "Gabinete ATX", precio: 130, stock: 1, imagen: "https://images.unsplash.com/photo-1593640495253-23196b27a87f?auto=format&fit=crop&w=800&q=80"},
    { id: 11, nombre: "Fuente 650W", precio: 145, stock: 0, imagen: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=800&q=80"},
    { id: 12, nombre: "Placa madre B760", precio: 210, stock: 1, imagen: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80"},
    { id: 13, nombre: "Procesador Ryzen 5", precio: 240, stock: 1, imagen: "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?auto=format&fit=crop&w=800&q=80"},
    { id: 14, nombre: "Memoria RAM 16GB", precio: 68, stock: 1, imagen: "https://images.unsplash.com/photo-1562976540-1502c2145186?auto=format&fit=crop&w=800&q=80"},
    { id: 15, nombre: "SSD NVMe 1TB", precio: 120, stock: 1, imagen: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=800&q=80"},
    { id: 16, nombre: "Disco HDD 2TB", precio: 85, stock: 0, imagen: "https://images.unsplash.com/photo-1531492746076-161ca9bcad58?auto=format&fit=crop&w=800&q=80"},
    { id: 17, nombre: "Placa de video RTX", precio: 580, stock: 1, imagen: "https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&w=800&q=80"},
    { id: 18, nombre: "Cooler CPU", precio: 48, stock: 1, imagen: "https://images.unsplash.com/photo-1587831990711-23ca6441447b?auto=format&fit=crop&w=800&q=80"},
    { id: 19, nombre: "Lector de tarjetas", precio: 30, stock: 0, imagen: "https://images.unsplash.com/photo-1616348436168-de43ad0db179?auto=format&fit=crop&w=800&q=80"},
    { id: 20, nombre: "Hub USB 7 puertos", precio: 42, stock: 1, imagen: "https://images.unsplash.com/photo-1625842268584-8f3296236761?auto=format&fit=crop&w=800&q=80"}
  ]
  return (
    <main>
      <h1>Catalogo de productos</h1>
      <section className='contenedor-productos'>
      {
        productos.map((producto) => (
          <Producto key={producto.id} nombre={producto.nombre} precio={producto.precio} stock={producto.stock} imagen={producto.imagen} />
        ))
      }
    </section>
    </main>

  )

}

export default App;
