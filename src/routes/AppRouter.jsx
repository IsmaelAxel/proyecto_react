import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Inicio from '../pages/Inicio.jsx'
import Productos from '../pages/Productos.jsx'
import Contacto from '../pages/Contacto.jsx'
import DetalleProducto from '../pages/DetalleProducto.jsx'
import NotFound from '../pages/NotFound.jsx'

import MainLayout from '../layouts/MainLayout.jsx'

function AppRouter() {
    return (
        <BrowserRouter>

            <Routes>

                <Route path="/" element={<MainLayout />}>

                    <Route index element={<Inicio />} />

                    <Route path="productos" element={<Productos />} />

                    <Route path="contacto" element={<Contacto />} />

                    <Route path="producto/:id" element={<DetalleProducto />} />

                    <Route path='*' element={<NotFound />} />

                </Route>

            </Routes>

        </BrowserRouter>
    )
}

export default AppRouter