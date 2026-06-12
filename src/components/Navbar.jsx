import { useNavigate, useLocation } from 'react-router-dom'

function Navbar() {
  const navigate = useNavigate()
  const location = useLocation()

  return (
    <nav style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '15px 30px',
      backgroundColor: '#0f172a',
      borderBottom: '1px solid #1e293b',
      color: '#ffffff',
      position: 'sticky',
      top: 0,
      zIndex: 1000
    }}>
      {/* 🧭 Kiri: Icon Gambar dari folder public + Judul (Aman & Rapih) */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <img 
          src="/logopbh.png"  // 🎯 Berhasil digabung! Membaca file di folder public lu
          alt="Logo Paguyuban" 
          style={{ 
            width: '35px', 
            height: '35px', 
            objectFit: 'contain' 
          }} 
        />
        <span style={{ fontWeight: 'bold', fontSize: '18px', letterSpacing: '0.5px' }}>
          PAGUYUBAN HADROH JABAR
        </span>
      </div>

      {/* ⬅️ Kanan: Tombol Kembali Otomatis (Tetap Dipertahankan) */}
      {location.pathname !== '/' && (
        <button 
          onClick={() => navigate(-1)} 
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            backgroundColor: '#3b82f6',
            color: '#ffffff',
            border: 'none',
            padding: '8px 14px',
            borderRadius: '6px',
            cursor: 'pointer',
            fontWeight: 'bold',
            fontSize: '14px',
            transition: 'background 0.2s'
          }}
          onMouseOver={(e) => e.target.style.backgroundColor = '#2563eb'}
          onMouseOut={(e) => e.target.style.backgroundColor = '#3b82f6'}
        >
          ⬅️ Kembali
        </button>
      )}
    </nav>
  )
}

export default Navbar