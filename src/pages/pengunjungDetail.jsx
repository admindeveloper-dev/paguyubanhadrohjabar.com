import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { supabase } from '../supabaseClient'
import './pengunjungDetail.css' 

function PengunjungDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [grup, setGrup] = useState(null)
  const [loading, setLoading] = useState(true)
  
  // 🎯 STATE BARU: Untuk menyimpan URL foto yang lagi diklik (buat di-zoom)
  const [fotoTerpilih, setFotoTerpilih] = useState(null)

  useEffect(() => {
    const ambilDetailGrup = async () => {
      try {
        setLoading(true)
        if (!id) return

        const { data, error } = await supabase
          .from('grup_hadroh')
          .select('*')
          .eq('id', id)
          .maybeSingle() 

        if (error) throw error
        setGrup(data)
      } catch (err) {
        console.error('Gagal memuat profil kelompok:', err)
      } finally {
        setLoading(false)
      }
    }

    ambilDetailGrup()
  }, [id])

  if (loading) {
    return (
      <div style={{ color: '#fff', textAlign: 'center', paddingTop: '100px' }}>
        <h2>⏳ Memuat Detail Grup Hadroh...</h2>
      </div>
    )
  }

  if (!grup) {
    return (
      <div style={{ color: '#fff', textAlign: 'center', paddingTop: '100px' }}>
        <h3>⚠️ Data kelompok tidak ditemukan, bro!</h3>
        <button onClick={() => navigate('/')} style={{ marginTop: '15px', padding: '10px 20px', backgroundColor: '#3b82f6', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>
          Kembali ke Beranda
        </button>
      </div>
    )
  }

  let fotoArray = []
  if (grup.foto_urls) {
    if (Array.isArray(grup.foto_urls)) {
      fotoArray = grup.foto_urls
    } else if (typeof grup.foto_urls === 'string') {
      fotoArray = [grup.foto_urls]
    }
  }

  const handleUndangWA = () => {
    if (!grup.nomor_hp) {
      alert('Nomor HP grup ini belum terdaftar, bro!')
      return
    }
    const nomorClean = grup.nomor_hp.replace(/[^0-9]/g, '') 
    const formatNomor = nomorClean.startsWith('0') ? '62' + nomorClean.slice(1) : nomorClean
    const pesan = encodeURIComponent(`Halo Admin ${grup.nama_grup || 'Grup'},\n\nKami tertarik untuk mengundang grup hadroh Anda. Boleh minta info selengkapnya? Terima kasih.`)
    window.open(`https://wa.me/${formatNomor}?text=${pesan}`, '_blank')
  }

  return (
    <div className="detail-grup-container" style={{ padding: '30px', color: '#fff', position: 'relative' }}>
      
      {/* 🎯 Navigasi Tombol Atas */}
      <div style={{ display: 'flex', gap: '10px', marginBottom: '30px', flexWrap: 'wrap' }}>
        <button 
          onClick={() => navigate('/')} 
          style={{ padding: '10px 20px', backgroundColor: '#3b82f6', color: '#fff', border: 'none', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer' }}
        >
          ⬅ Kembali ke Beranda
        </button>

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

      {/* Header Info */}
      <div style={{ textAlign: 'center', marginBottom: '30px' }}>
        <h1>{grup.nama_grup || 'Grup Hadroh'}</h1>
        <h4 style={{ color: '#3b82f6' }}>Majelis: {grup.nama_majelis || '-'}</h4>
        <p style={{ color: '#94a3b8' }}>📍 Daerah: {grup.daerah || '-'}</p>
      </div>

      {/* Konten Deskripsi */}
      <div style={{ backgroundColor: '#1e293b', padding: '20px', borderRadius: '8px', marginBottom: '20px' }}>
        <h3 style={{ borderBottom: '2px solid #3b82f6', paddingBottom: '5px', marginBottom: '15px' }}>📝 Profil</h3>
        <p style={{ color: '#cbd5e1', whiteSpace: 'pre-line', lineHeight: '1.6' }}>
          {grup.deskripsi || 'Belum ada deskripsi profil.'}
        </p>
      </div>

      {/* Bagian Galeri Foto */}
      <div style={{ backgroundColor: '#1e293b', padding: '20px', borderRadius: '8px', marginBottom: '20px' }}>
        <h3 style={{ borderBottom: '2px solid #3b82f6', paddingBottom: '5px', marginBottom: '15px' }}>📸 Galeri Foto (Klik foto untuk memperbesar)</h3>
        {fotoArray.length === 0 ? (
          <p style={{ color: '#64748b' }}>Belum ada foto kegiatan.</p>
        ) : (
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            {fotoArray.map((imgUrl, index) => {
              if (!imgUrl || typeof imgUrl !== 'string') return null
              return (
                <img 
                  key={index} 
                  src={imgUrl} 
                  alt="Galeri" 
                  onClick={() => setFotoTerpilih(imgUrl)} // 🎯 Pas diklik, link foto masuk ke state
                  style={{ 
                    width: '150px', 
                    height: '100px', 
                    objectFit: 'cover', 
                    borderRadius: '6px', 
                    cursor: 'pointer',
                    transition: 'transform 0.2s, filter 0.2s'
                  }} 
                  onMouseOver={(e) => {
                    e.target.style.transform = 'scale(1.05)'
                    e.target.style.filter = 'brightness(1.1)'
                  }}
                  onMouseOut={(e) => {
                    e.target.style.transform = 'scale(1)'
                    e.target.style.filter = 'brightness(1)'
                  }}
                />
              )
            })}
          </div>
        )}
      </div>

      {/* Tombol Undang */}
      <div style={{ textAlign: 'center', marginTop: '30px' }}>
        <button 
          onClick={handleUndangWA}
          style={{ padding: '12px 30px', backgroundColor: '#2ecc71', color: '#fff', border: 'none', borderRadius: '25px', fontSize: '16px', fontWeight: 'bold', cursor: 'pointer' }}
        >
          🟢 Hubungi via WhatsApp & Undang Grup
        </button>
      </div>

      {/* 🔍 POP-UP MODAL PREVIEW (Hanya muncul kalau fotoTerpilih ada isinya) */}
      {fotoTerpilih && (
        <div 
          onClick={() => setFotoTerpilih(null)} // Klik di luar foto/background hitam otomatis nge-close
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            backgroundColor: 'rgba(0, 0, 0, 0.85)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 9999,
            cursor: 'zoom-out',
            animation: 'fadeIn 0.2s ease-out'
          }}
        >
          {/* Tombol X Close */}
          <button 
            onClick={() => setFotoTerpilih(null)}
            style={{
              position: 'absolute',
              top: '20px',
              right: '25px',
              backgroundColor: 'transparent',
              border: 'none',
              color: '#fff',
              fontSize: '35px',
              cursor: 'pointer',
              fontWeight: 'bold'
            }}
          >
            ✕
          </button>

          {/* Gambar Ukuran Besar */}
          <img 
            src={fotoTerpilih} 
            alt="Preview Besar" 
            onClick={(e) => e.stopPropagation()} // Supaya pas gambar diklik, modalnya gak ikutan ke-close
            style={{
              maxWidth: '90%',
              maxHeight: '85%',
              borderRadius: '8px',
              boxShadow: '0 4px 20px rgba(0,0,0,0.5)',
              cursor: 'default',
              objectFit: 'contain'
            }}
          />
        </div>
      )}

    </div>
  )
}

export default PengunjungDetail