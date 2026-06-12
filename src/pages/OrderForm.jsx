import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { supabase } from '../supabaseClient'
import './OrderForm.css'

function OrderForm() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [grup, setGrup] = useState(null)
  const [loading, setLoading] = useState(true)

  const [namaPengundang, setNamaPengundang] = useState('')
  const [tanggalAcara, setTanggalAcara] = useState('')
  const [lokasiAcara, setLokasiAcara] = useState('')
  const [keterangan, setKeterangan] = useState('')

  useEffect(() => {
    async function ambilData() {
      try {
        let query = await supabase.from('grup_hadroh').select('*').eq('id', id).maybeSingle()
        if (!query.data) {
          query = await supabase.from('grup_hadroh').select('*').eq('ID', id).maybeSingle()
        }
        if (query.data) {
          setGrup(query.data)
        }
      } catch {
        console.error("Gagal menghubungkan ke database")
      } finally {
        setLoading(false)
      }
    }
    ambilData()
  }, [id])

  const handleKirimUndangan = (e) => {
    e.preventDefault()
    if (!grup?.nomor_hp) {
      alert("Nomor HP grup tidak ditemukan bro!")
      return
    }
    const nomorTarget = grup.nomor_hp.replace(/[^0-9]/g, '')
    const textWa = `Assalamu'alaikum Wr. Wb. \n\nHalo *${grup.nama_grup}*, saya *${namaPengundang}* ingin mengundang grup hadroh Anda pada:\n\n📅 *Tanggal Acara:* ${tanggalAcara}\n📍 *Lokasi:* ${lokasiAcara}\n📝 *Keterangan Acara:* ${keterangan}`
    window.open(`https://wa.me/${nomorTarget}?text=${encodeURIComponent(textWa)}`, '_blank')
  }

  if (loading) return <div className="container-full-page"><p style={{ color: '#94a3b8' }}>Menghubungkan...</p></div>

  return (
    <div className="container-full-page animasi-muncul">
      <div className="order-box-full">
        
        {/* 🎯 Navigasi Tombol Atas */}
        <div style={{ display: 'flex', gap: '10px', marginBottom: '20px', flexWrap: 'wrap' }}>
          <button 
            type="button"
            onClick={() => navigate(`/grup/${id}`)} 
            className="btn-kembali-order"
            style={{ margin: 0 }}
          >
            ⬅ Kembali ke Detail
          </button>
          
          {/* 🔥 Tombol Kembali ke Halaman Login */}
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
        
        <h2 className="judul-form-order">📅 Undang Grop: {grup?.nama_grup || 'Hadroh'}</h2>
        
        <form onSubmit={handleKirimUndangan}>
          <div className="grup-input-order">
            <label>Nama Anda / Instansi:</label>
            <input type="text" className="input-order-dark" required value={namaPengundang} onChange={e => setNamaPengundang(e.target.value)} placeholder="Masukkan nama lengkap Anda..." />
          </div>

          <div className="grup-input-order">
            <label>Tanggal Pelaksanaan Acara:</label>
            <input type="date" className="input-order-dark" required value={tanggalAcara} onChange={e => setTanggalAcara(e.target.value)} style={{ colorScheme: 'dark' }} />
          </div>

          <div className="grup-input-order">
            <label>Lokasi / Alamat Lengkap Acara:</label>
            <input type="text" className="input-order-dark" required value={lokasiAcara} onChange={e => setLokasiAcara(e.target.value)} placeholder="Contoh: Gedung / Lapangan / Jalan..." />
          </div>

          <div className="grup-input-order">
            <label>Keterangan Tambahan Acara:</label>
            <textarea className="input-order-dark textarea-custom" rows="4" value={keterangan} onChange={e => setKeterangan(e.target.value)} placeholder="Contoh: Acara khitanan, maulid nabi, seragam putih..."></textarea>
          </div>

          <button type="submit" className="btn-submit-order">💬 Kirim Undangan ke WhatsApp</button>
        </form>
      </div>
    </div>
  )
}

export default OrderForm