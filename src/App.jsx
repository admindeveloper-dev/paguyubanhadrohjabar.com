import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout' 

// Import Halaman dari folder pages
import AdminDashboard from './pages/AdminDashboard'
import AdminForm from './pages/AdminForm'         
import AdminEditForm from './pages/AdminEditForm' 
import PengunjungDetail from './pages/pengunjungDetail' // p kecil, D besar sesuai struktur folder lu
import Login from './pages/Login' 
import Galeri from './pages/Galeri'
import OrderForm from './pages/OrderForm'
import PengunjungList from './pages/PengunjungList'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        
        {/* RUTE KHUSUS LOGIN (Tanpa Navbar/Footer) */}
        <Route path="/login" element={<Login />} />

        {/* RUTE YANG MEMAKAI NAVBAR & FOOTER */}
        <Route element={<Layout />}>
          
          {/* Halaman utama pengunjung */}
          <Route path="/" element={<PengunjungList />} />
          <Route path="/pengunjung" element={<PengunjungList />} />
          
          {/* 🎯 PERBAIKAN DI SINI: Rute diganti jadi /grup/:id biar singkron ama tombol beranda lu! */}
          <Route path="/grup/:id" element={<PengunjungDetail />} />
          
          <Route path="/galeri" element={<Galeri />} />
          <Route path="/order" element={<OrderForm />} />
          
          {/* Panel Admin */}
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/tambah" element={<AdminForm />} />
          <Route path="/admin/edit/:id" element={<AdminEditForm />} />
          
        </Route>

      </Routes>
    </BrowserRouter>
  )
}

export default App