import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { supabase } from '../supabaseClient'
import './AdminForm.css' // Memakai CSS yang sama dengan AdminForm agar seragam

function AdminEditForm() {
  const { id } = useParams()
  const navigate = useNavigate()
  
  // State Form
  const [namaGrup, setNamaGrup] = useState('')
  const [namaMajelis, setNamaMajelis] = useState('')
  const [daerah, setDaerah] = useState('')
  const [nomorHp, setNomorHp] = useState('')
  const [deskripsi, setDeskripsi] = useState('') 
  const [listFotoBase64, setListFotoBase64] = useState([])
  const [loading, setLoading] = useState(true)
  const [tombolLoading, setTombolLoading] = useState(false)

  // 1. Ambil data grup yang mau diedit berdasarkan ID
  useEffect(() => {
    const ambilDataGrup = async () => {
      try {
        setLoading(true)
        const { data, error } = await supabase
          .from('grup_hadroh')
          .select('*')
          .eq('id', id)
          .single()

        if (error) throw error

        if (data) {
          setNamaGrup(data.nama_grup || '')
          setNamaMajelis(data.nama_majelis || '')
          setDaerah(data.daerah || '')
          setNomorHp(data.nomor_hp || '')
          setDeskripsi(data.deskripsi || '')
          // Pastikan format foto dari database itu Array, kalau string atau kosong kita amankan
          if (Array.isArray(data.foto_urls)) {
            setListFotoBase64(data.foto_urls)
          } else if (typeof data.foto_urls === 'string') {
            setListFotoBase64(data.foto_urls.includes(',') ? data.foto_urls.split(',') : [data.foto_urls])
          } else {
            setListFotoBase64([])
          }
        }
      } catch (err) {
        console.error('Gagal memuat data grup:', err)
        alert('Data gagal diambil dari database!')
      } finally {
        setLoading(false)
      }
    }

    if (id) {
      ambilDataGrup()
    }
  }, [id])

  // 2. Handler Tambah Foto Baru (Menggabungkan, BUKAN menimpa)
  const handleUploadBanyakFile = (e) => {
    if (!e.target.files) return
    const files = Array.from(e.target.files)
    const arrayBaru = []
    
    files.forEach((file) => {
      const reader = new FileReader()
      reader.readAsDataURL(file)
      reader.onload = (event) => {
        const img = new Image()
        img.src = event.target.result
        img.onload = () => {
          const canvas = document.createElement('canvas')
          const MAX_WIDTH = 600 
          const scaleSize = MAX_WIDTH / img.width
          canvas.width = MAX_WIDTH
          canvas.height = img.height * scaleSize

          const ctx = canvas.getContext('2d')
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
          const compressedBase64 = canvas.toDataURL('image/jpeg', 0.6)
          
          arrayBaru.push(compressedBase64)
          
          // 🔥 GABUNGKAN DATA: Foto lama + foto baru bersatu di sini
          if (arrayBaru.length === files.length) {
            setListFotoBase64((fotoLama) => {
              const baseFoto = Array.isArray(fotoLama) ? fotoLama : []
              return [...baseFoto, ...arrayBaru]
            })
          }
        }
      }
    })
  }

  // 3. Fungsi Hapus Foto Satu-Satu dari list preview
  const handleHapusSatuFoto = (indexYangDihapus) => {
    setListFotoBase64((fotoLama) => 
      fotoLama.filter((_, index) => index !== indexYangDihapus)
    )
  }

  // 4. Kirim Update Data ke Supabase
  const handleUpdateData = async (e) => {
    e.preventDefault()
    setTombolLoading(true)

    try {
      const { error } = await supabase
        .from('grup_hadroh')
        .update({ 
          nama_grup: namaGrup, 
          nama_majelis: namaMajelis, 
          daerah: daerah, 
          nomor_hp: nomorHp, 
          deskripsi: deskripsi, 
          foto_urls: listFotoBase64 // Menyimpan list array foto yang paling update
        })
        .eq('id', id)
      
      if (error) throw error
      alert('Data grup hadroh berhasil diperbarui, bro!')
      navigate('/admin')
    } catch (err) {
      alert(`Gagal memperbarui data! Pesan: ${err.message || err}`)
      console.error(err)
    } finally {
      setTombolLoading(false)
    }
  }

  if (loading) {
    return <div style={{ color: '#fff', textAlign: 'center', paddingTop: '100px' }}>Memuat Data Grup Untuk Diedit...</div>
  }

  return (
    <div className="container-full-page animasi-muncul">
      <div className="tambah-box-full">
        
        {/* 🎯 Navigasi Tombol Atas */}
        <div style={{ display: 'flex', gap: '10px', marginBottom: '20px', flexWrap: 'wrap' }}>
          <button 
            type="button"
            onClick={() => navigate('/admin')} 
            className="btn-kembali-admin"
            style={{ margin: 0 }}
          >
            ⬅ Kembali ke Panel
          </button>

          {/* 🔥 Tombol Kembali ke Halaman Login (Sesuai Request) */}
          <button 
            type="button"
            onClick={() => navigate('/login')} 
            style={{
              background: '#1e293b',
              color: '#fff',
              border: '1px solid #475569',
              padding: '8px 14px',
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

        <h2 className="judul-form-admin">✏️ Edit Kelompok Hadroh</h2>
        
        <form onSubmit={handleUpdateData}>
          <div className="grup-input-admin">
            <label>Nama Grup Hadroh:</label>
            <input type="text" className="input-transparan-dark" required value={namaGrup} onChange={e => setNamaGrup(e.target.value)} />
          </div>

          <div className="grup-input-admin">
            <label>Nama Majelis (Opsional):</label>
            <input type="text" className="input-transparan-dark" value={namaMajelis} onChange={e => setNamaMajelis(e.target.value)} />
          </div>

          <div className="grup-input-admin">
            <label>Daerah Asal:</label>
            <input type="text" className="input-transparan-dark" required value={daerah} onChange={e => setDaerah(e.target.value)} />
          </div>

          <div className="grup-input-admin">
            <label>No HP / WhatsApp Aktif:</label>
            <input type="text" className="input-transparan-dark" required value={nomorHp} onChange={e => setNomorHp(e.target.value)} />
          </div>

          {/* 📝 INPUT DESKRIPSI UNTUK EDIT */}
          <div className="grup-input-admin">
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>Deskripsi / Profil Grup (Opsional):</label>
            <textarea 
              className="input-transparan-dark" 
              rows="4" 
              value={deskripsi} 
              onChange={e => setDeskripsi(e.target.value)} 
              style={{ 
                width: '100%',
                padding: '12px',
                backgroundColor: '#1e293b', 
                color: '#ffffff',           
                border: '1px solid #475569', 
                borderRadius: '8px',
                resize: 'vertical',
                fontFamily: 'inherit'
              }}
            />
          </div>

          {/* 📸 INPUT DAN PREVIEW FOTO */}
          <div className="grup-input-admin">
            <label>Foto Galeri (Tambah foto baru):</label>
            <input type="file" accept="image/*" className="input-transparan-dark" multiple onChange={handleUploadBanyakFile} />
            
            <div style={{ marginTop: '15px' }}>
              <label style={{ fontSize: '13px', color: '#94a3b8', display: 'block', marginBottom: '8px' }}>
                Total Foto: {listFotoBase64.length} Gambar (Klik tombol ✕ untuk menghapus foto tertentu)
              </label>
              
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginTop: '10px' }}>
                {listFotoBase64.map((foto, i) => (
                  <div key={`edit-img-${i}`} style={{ position: 'relative', width: '90px', height: '60px', backgroundColor: '#0f172a', borderRadius: '6px', overflow: 'visible' }}>
                    <img src={foto} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '6px' }} />
                    
                    {/* ✕ TOMBOL SILANG SAKTI BUAT HAPUS FOTO SATU-SATU */}
                    <button 
                      type="button"
                      onClick={() => handleHapusSatuFoto(i)}
                      style={{
                        position: 'absolute', top: '-6px', right: '-6px', backgroundColor: '#ef4444', 
                        color: '#fff', border: 'none', borderRadius: '50%', width: '20px', height: '20px', 
                        fontSize: '11px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontWeight: 'bold', boxShadow: '0 2px 4px rgba(0,0,0,0.3)'
                      }}
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <button type="submit" disabled={tombolLoading} className="btn-submit-admin" style={{ marginTop: '20px' }}>
            {tombolLoading ? '⏳ Memperbarui...' : '🚀 Simpan Perubahan Data'}
          </button>
        </form>
      </div>
    </div>
  )
}

export default AdminEditForm