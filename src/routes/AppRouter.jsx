import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Inicio from '../pages/Inicio.jsx'
import Productos from '../pages/Productos.jsx'
import Contacto from '../pages/Contacto.jsx'
import DetalleProducto from '../pages/DetalleProducto.jsx'
import NotFound from '../pages/NotFound.jsx'
import Perfil from '../pages/Perfil.jsx'
import Login from '../pages/Login.jsx'
import Registro from '../pages/Registro.jsx'
import ProtectedRoute from './ProtectedRoute.jsx'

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

                    <Route path='login' element={<Login/>}/>
                    
                    <Route path='registro' element={<Registro/>}/>
                    
                    <Route element={<ProtectedRoute/>}>

                    <Route path='perfil' element={<Perfil/>}/>

                    </Route>



                </Route>

            </Routes>

        </BrowserRouter>
    )
}

export default AppRouter