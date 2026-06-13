import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabaseClient'
import "./pengunjung-list.css";

function PengunjungList() {
  const navigate = useNavigate()
  const [daftarGrup, setDaftarGrup] = useState([])
  const [loading, setLoading] = useState(true)
  const [pencarian, setPencarian] = useState('')

  useEffect(() => {
    async function ambilData() {
      try {
        const { data, error } = await supabase.from('grup_hadroh').select('*').order('created_at', { ascending: false })
        if (!error && data) setDaftarGrup(data)
      } catch {
        console.error("Gagal memuat katalog")
      } finally {
        setLoading(false)
      }
    }
    ambilData()
  }, [])

  const filtered = daftarGrup.filter(g => 
    g.nama_grup?.toLowerCase().includes(pencarian.toLowerCase()) || 
    g.daerah?.toLowerCase().includes(pencarian.toLowerCase())
  )

  return (
    <div className="container-full-page animasi-muncul">
      {/* 🎯 Navigasi Tombol Atas / Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '15px' }}>
        <div className="header-pengunjung" style={{ margin: 0 }}>
          <h1 className="judul-utama">🎵 Paguyuban Hadroh</h1>
          <p className="sub-judul">Cari & Undang Grup Hadroh Terbaik di Daerahmu</p>
        </div>

        {/* 🔥 Tombol Kembali ke Halaman Login */}
        <button 
          type="button"
          onClick={() => navigate('/login')} 
          style={{
            background: '#1e293b',
            color: '#fff',
            border: '1px solid #475569',
            padding: '10px 20px',
            borderRadius: '6px',
            cursor: 'pointer',
            fontWeight: 'bold',
            fontSize: '14px',
            display: 'flex',
            alignItems: 'center',
            gap: '6px'
          }}
        >
          🔐 Ke Halaman Login
        </button>
      </div>

      <div className="search-container">
        <input type="text" placeholder="🔍 Masukkan nama grup atau daerah..." value={pencarian} onChange={e => setPencarian(e.target.value)} className="input-pencarian-dark" />
      </div>

      {loading ? (
        <p style={{ textAlign: 'center', color: '#94a3b8' }}>Memuat data katalog...</p>
      ) : filtered.length > 0 ? (
        <div className="grid-katalog-full">
          {filtered.map((g, indeks) => {
            const targetId = g.id || g.ID
            
            // 📝 LOGIKA MEMBACA ARRAY DARI JSONB SECARA AMAN
            let urlFotoFinal = 'https://placehold.co/600x400?text=No+Image'
            
            if (g.foto_urls) {
              if (Array.isArray(g.foto_urls) && g.foto_urls.length > 0) {
                urlFotoFinal = g.foto_urls[0] // Ambil gambar pertama dari array jsonb
              } else if (typeof g.foto_urls === 'string') {
                // Skenario cadangan jika ada data lama berbentuk string teks
                urlFotoFinal = g.foto_urls.includes('|||') ? g.foto_urls.split('|||')[0] : g.foto_urls
              }
            }

            return (
              <div key={targetId || `grup-${indeks}`} className="card-hadroh-dark">
                <div className="wrapper-foto-katalog">
                  <img src={urlFotoFinal} alt={g.nama_grup || 'Hadroh'} className="img-katalog" onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/600x400?text=Gambar+Bermasalah' }} />
                </div>
                <div className="konten-card-katalog">
                  <div>
                    <h3 className="nama-grup-katalog">{g.nama_grup || 'Tanpa Nama'}</h3>
                    <p className="daerah-grup-katalog">📍 {g.daerah || 'Daerah Belum Diisi'}</p>
                    {g.sosmed && <p style={{ color: '#3b82f6', fontSize: '13px', marginTop: '6px', fontWeight: 'bold' }}>📱 {g.sosmed}</p>}
                  </div>
                  <button onClick={() => navigate(`/grup/${targetId}`)} className="btn-lihat-detail">Lihat Detail & Undang ➡️</button>
                </div>
              </div>
            )
          })}
        </div>
      ) : (
        <p style={{ textAlign: 'center', color: '#94a3b8' }}>Grup hadroh tidak ditemukan, bro.</p>
      )}
    </div>
  )
}

export default PengunjungList
// pancingan vercel