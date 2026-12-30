import {Navigate, Outlet} from "react-router-dom"
import { useContext } from "react"
import { AuthContext } from "../context/AuthContext"

const ProtectedRoute = () => {
    const {usuario} = useContext(AuthContext)

    if(!usuario){
        return <Navigate to="/login" replace/>
    }

    return <Outlet/>
}

export default ProtectedRoute