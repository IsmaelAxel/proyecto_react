import { Outlet } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'

function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col">

      <Navbar />

      <div className="flex-1">
        <Outlet />
      </div>

      <Footer />

    </div>
  )
}

export default MainLayout