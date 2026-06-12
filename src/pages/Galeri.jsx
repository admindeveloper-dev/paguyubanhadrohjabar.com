import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabaseClient'
import './Galeri.css'

function Galeri() {
  const navigate = useNavigate()
  const [semuaFoto, setSemuaFoto] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function muatSemuaFoto() {
      try {
        const { data } = await supabase.from('grup_hadroh').select('foto_urls, nama_grup')
        
        if (data) {
          const susunanFoto = []
          data.forEach(grup => {
            if (grup.foto_urls) {
              // Memisahkan URL foto menggunakan pembatas baru atau pembatas lama
              const pecahanArr = grup.foto_urls.includes('|||') 
                ? grup.foto_urls.split('|||') 
                : grup.foto_urls.split(',')
                
              pecahanArr.forEach(url => {
                // Bersihkan spasi kosong jika ada agar URL tidak rusak
                const urlBersih = url.trim()
                if (urlBersih) {
                  susunanFoto.push({ url: urlBersih, nama: grup.nama_grup })
                }
              })
            }
          })
          setSemuaFoto(susunanFoto)
        }
      } catch {
        console.error("Gagal mengambil galeri foto")
      } finally {
        setLoading(false)
      }
    }
    muatSemuaFoto()
  }, [])

  return (
    <div className="container-full-page animasi-muncul">
      <button 
        onClick={() => navigate(-1)} 
        style={{ 
          background: '#1e293b', 
          color: '#fff', 
          border: '1px solid #334155', 
          padding: '10px 18px', 
          borderRadius: '8px', 
          cursor: 'pointer', 
          marginBottom: '25px', 
          fontWeight: 'bold',
          transition: 'background 0.2s'
        }}
        onMouseEnter={(e) => e.target.style.background = '#334155'}
        onMouseLeave={(e) => e.target.style.background = '#1e293b'}
      >
        ⬅ Kembali
      </button>

      <div style={{ marginBottom: '30px' }}>
        <h2 style={{ color: '#3b82f6', margin: '0 0 5px 0', fontSize: '28px', fontWeight: 'bold' }}>
          🖼️ Galeri Foto Kegiatan Hadroh
        </h2>
        <p style={{ color: '#94a3b8', margin: 0 }}>Dokumentasi visual dari seluruh grup hadroh yang terdaftar</p>
      </div>

      {loading ? (
        <p style={{ color: '#94a3b8' }}>Memuat album foto...</p>
      ) : semuaFoto.length > 0 ? (
        <div className="galeri-grid">
          {semuaFoto.map((item, indeks) => (
            <div key={`foto-${indeks}`} className="galeri-item-wrapper">
              <img 
                src={item.url} 
                alt={`Kegiatan ${item.nama}`} 
                className="galeri-img" 
                onError={(e) => {
                  e.target.onerror = null;
                  // Jika URL foto error/rusak, otomatis diganti gambar placeholder yang rapi
                  e.target.src = 'https://placehold.co/600x450?text=Format+Foto+Error';
                }}
              />
              <div className="galeri-overlay-text">
                {item.nama}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p style={{ color: '#94a3b8' }}>Belum ada dokumentasi foto yang di-upload, bro.</p>
      )}
    </div>
  )
}

export default Galeri