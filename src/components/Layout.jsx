import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'

function Layout() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: '#0f172a' }}>
      <Navbar />
      
      <main style={{ flex: 1 }}>
        <Outlet />
      </main>
      
      <Footer />
    </div>
  )
}

export default Layout