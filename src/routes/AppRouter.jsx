import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Inicio from '../pages/Inicio.jsx'
import Productos from '../pages/Productos.jsx'
import Contacto from '../pages/Contacto.jsx'
import DetalleProducto from '../pages/DetalleProducto.jsx'
import NotFound from '../pages/NotFound.jsx'
import Perfil from '../pages/Perfil.jsx'
import Login from '../pages/Login.jsx'
import ProtectedRoute from './ProtectedRoute.jsx'

import MainLayout from '../layouts/mainLayout.jsx'

function AppRouter({usuario, iniciarSesion, cerrarSesion}) {
    return (
        <BrowserRouter>

            <Routes>

                <Route path="/" element={<MainLayout />}>

                    <Route index element={<Inicio />} />

                    <Route path="productos" element={<Productos />} />

                    <Route path="contacto" element={<Contacto />} />

                    <Route path="producto/:id" element={<DetalleProducto />} />

                    <Route path='*' element={<NotFound />} />

                    <Route path='/login' element={<Login iniciarSesion={iniciarSesion}/>}/>
                    
                    <Route element={<ProtectedRoute isAllowed={!!usuario}/>}>

                    <Route path='/perfil' element={<Perfil usuario={usuario} cerrarSesion={cerrarSesion} />}/>

                    </Route>



                </Route>

            </Routes>

        </BrowserRouter>
    )
}

export default AppRouter