import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabaseClient'
import './AdminDashboard.css' 

function AdminDashboard() {
  const navigate = useNavigate()
  const [listGrup, setListGrup] = useState([])
  const [loading, setLoading] = useState(true)

  // Fungsi ambil data dari Supabase
  const ambilDataGrup = async () => {
    try {
      const { data, error } = await supabase
        .from('grup_hadroh')
        .select('*')
        .order('id', { ascending: false })

      if (error) throw error
      setListGrup(data || [])
    } catch (err) {
      console.error('Gagal mengambil data untuk dashboard admin:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    let diabaikan = false

    const inisialisasiData = async () => {
      if (!diabaikan) {
        await ambilDataGrup()
      }
    }

    inisialisasiData()

    return () => {
      diabaikan = true
    }
  }, [])

  // Fungsi Hapus Data Grup
  const handleHapusGrup = async (id, nama) => {
    const konfirmasi = window.confirm(`Apakah lu yakin ingin menghapus grup "${nama}"?`)
    if (!konfirmasi) return

    try {
      const { error } = await supabase.from('grup_hadroh').delete().eq('id', id)
      if (error) throw error
      alert('Grup hadroh berhasil dihapus, bro!')
      await ambilDataGrup() 
    } catch (err) {
      alert('Gagal menghapus data!')
      console.error(err)
    }
  }

  if (loading) {
    return <div style={{ color: '#fff', textAlign: 'center', paddingTop: '100px' }}>Memuat Dashboard Admin...</div>
  }

  return (
    <div className="admin-dashboard-container" style={{ padding: '30px', color: '#fff' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px', flexWrap: 'wrap', gap: '15px' }}>
        <div>
          <h2>🛠️ Panel Kendali Admin</h2>
          <p style={{ color: '#94a3b8' }}>Kelola daftar kelompok hadroh dan majelis di sini.</p>
        </div>
        
        {/* 🎯 Kumpulan Tombol Navigasi Kanan Atas */}
        <div style={{ display: 'flex', gap: '10px' }}>
          {/* 🔥 Tombol Kembali ke Halaman Login */}
          <button 
            type="button"
            onClick={() => navigate('/login')} 
            style={{
              background: '#1e293b',
              color: '#fff',
              border: '1px solid #475569',
              padding: '12px 20px',
              borderRadius: '8px',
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

          <button 
            onClick={() => navigate('/admin/tambah')} 
            style={{ padding: '12px 20px', backgroundColor: '#2ecc71', color: '#fff', border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' }}
          >
            ➕ Tambah Grup Baru
          </button>
        </div>
      </div>

      <div style={{ overflowX: 'auto', backgroundColor: '#1e293b', borderRadius: '10px', padding: '10px' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid #334155', color: '#94a3b8' }}>
              <th style={{ padding: '12px' }}>Foto Utama</th>
              <th style={{ padding: '12px' }}>Nama Grup</th>
              <th style={{ padding: '12px' }}>Majelis</th>
              <th style={{ padding: '12px' }}>Daerah</th>
              <th style={{ padding: '12px' }}>Deskripsi</th>
              <th style={{ padding: '12px' }}>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {listGrup.length === 0 ? (
              <tr>
                <td colSpan="6" style={{ textAlign: 'center', padding: '20px', color: '#64748b' }}>Belum ada data grup hadroh, bro.</td>
              </tr>
            ) : (
              listGrup.map((g) => {
                const fotoArray = Array.isArray(g.foto_urls) ? g.foto_urls : []
                const fotoUtama = fotoArray.length > 0 ? fotoArray[0] : 'https://placehold.co/80x50?text=No+Img'

                return (
                  <tr key={g.id} style={{ borderBottom: '1px solid #334155' }}>
                    <td style={{ padding: '12px' }}>
                      <img src={fotoUtama} alt="Grup" style={{ width: '70px', height: '45px', objectFit: 'cover', borderRadius: '6px' }} />
                    </td>
                    <td style={{ padding: '12px', fontWeight: 'bold' }}>{g.nama_grup}</td>
                    <td style={{ padding: '12px', color: '#cbd5e1' }}>{g.nama_majelis || '-'}</td>
                    <td style={{ padding: '12px' }}>📍 {g.daerah}</td>
                    <td style={{ padding: '12px', color: '#94a3b8', fontSize: '13px', maxWidth: '200px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {g.deskripsi || '-'}
                    </td>
                    <td style={{ padding: '12px' }}>
                      <button 
                        onClick={() => navigate(`/admin/edit/${g.id}`)} 
                        style={{ marginRight: '8px', padding: '6px 12px', backgroundColor: '#3b82f6', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                      >
                        ✏️ Edit
                      </button>
                      <button 
                        onClick={() => handleHapusGrup(g.id, g.nama_grup)} 
                        style={{ padding: '6px 12px', backgroundColor: '#ef4444', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                      >
                        🗑️ Hapus
                      </button>
                    </td>
                  </tr>
                )
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default AdminDashboard