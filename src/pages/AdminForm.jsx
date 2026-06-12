import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabaseClient'
import './AdminForm.css' // Pastikan CSS F besar sesuai nama file lu

function AdminForm() {
  const navigate = useNavigate()
  const [namaGrup, setNamaGrup] = useState('')
  const [namaMajelis, setNamaMajelis] = useState('')
  const [daerah, setDaerah] = useState('')
  const [nomorHp, setNomorHp] = useState('')
  const [deskripsi, setDeskripsi] = useState('') 
  const [listFotoBase64, setListFotoBase64] = useState([])
  const [loading, setLoading] = useState(false)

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
          if (arrayBaru.length === files.length) {
            setListFotoBase64(arrayBaru)
          }
        }
      }
    })
  }

  const handleSimpanData = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      const { error } = await supabase.from('grup_hadroh').insert([
        { 
          nama_grup: namaGrup, 
          nama_majelis: namaMajelis, 
          daerah: daerah, 
          nomor_hp: nomorHp, 
          deskripsi: deskripsi, 
          foto_urls: listFotoBase64 
        }
      ])
      
      if (error) throw error
      alert('Grup hadroh berhasil ditambahkan, bro!')
      navigate('/admin')
    } catch (err) {
      alert(`Gagal menyimpan data kelompok! Pesan: ${err.message || err}`)
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container-full-page animasi-muncul">
      <div className="tambah-box-full">
        
        {/* 🎯 BAGIAN TOMBOL-TOMBOL NAVIGASI ATAS */}
        <div style={{ display: 'flex', gap: '10px', marginBottom: '20px', flexWrap: 'wrap' }}>
          <button 
            type="button"
            onClick={() => navigate('/admin')} 
            className="btn-kembali-admin"
            style={{ margin: 0 }}
          >
            ⬅ Kembali ke Panel
          </button>

          {/* 🔥 INI TOMBOL BARU: Langsung meluncur ke halaman utama pengunjung ('/') */}
          <button 
            type="button"
            onClick={() => navigate('/')} 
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
            🏠 Ke Halaman Utama
          </button>
        </div>

        <h2 className="judul-form-admin">➕ Tambah Kelompok Hadroh Baru</h2>
        
        <form onSubmit={handleSimpanData}>
          <div className="grup-input-admin">
            <label>Nama Grup Hadroh:</label>
            <input type="text" className="input-transparan-dark" required value={namaGrup} onChange={e => setNamaGrup(e.target.value)} placeholder="Masukkan nama grup..." />
          </div>

          <div className="grup-input-admin">
            <label>Nama Majelis (Opsional):</label>
            <input type="text" className="input-transparan-dark" value={namaMajelis} onChange={e => setNamaMajelis(e.target.value)} placeholder="Masukkan nama majelis..." />
          </div>

          <div className="grup-input-admin">
            <label>Daerah Asal:</label>
            <input type="text" className="input-transparan-dark" required value={daerah} onChange={e => setDaerah(e.target.value)} placeholder="Contoh: Bandung Barat" />
          </div>

          <div className="grup-input-admin">
            <label>No HP / WhatsApp Aktif:</label>
            <input type="text" className="input-transparan-dark" required value={nomorHp} onChange={e => setNomorHp(e.target.value)} placeholder="Contoh: 0812345..." />
          </div>

          <div className="grup-input-admin">
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>Deskripsi / Profil Grup (Opsional):</label>
            <textarea 
              className="input-transparan-dark" 
              rows="4" 
              value={deskripsi} 
              onChange={e => setDeskripsi(e.target.value)} 
              placeholder="Tuliskan sejarah singkat, jadwal latihan, atau profil kelompok di sini..."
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

          <div className="grup-input-admin">
            <label>Foto Galeri (Bisa pilih lebih dari 1 foto):</label>
            <input type="file" accept="image/*" className="input-transparan-dark" required multiple onChange={handleUploadBanyakFile} />
            {listFotoBase64.length > 0 && (
              <div style={{ marginTop: '10px' }}>
                <p style={{ color: '#2ecc71', fontSize: '13px' }}>✓ {listFotoBase64.length} Gambar siap diunggah</p>
                <div className="preview-foto-grid">
                  {listFotoBase64.map((f, i) => (
                    <img key={`prev-${i}`} src={f} alt="Preview" className="img-preview-item" style={{ objectFit: 'cover', borderRadius: '6px', width: '80px', height: '50px' }} />
                  ))}
                </div>
              </div>
            )}
          </div>

          <button type="submit" disabled={loading} className="btn-submit-admin">
            {loading ? '⏳ Menyimpan...' : '🚀 Simpan Kelompok Hadroh'}
          </button>
        </form>
      </div>
    </div>
  )
}

export default AdminForm