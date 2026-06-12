import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './Login.css'

function Login() {
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  const handleLogin = (e) => {
    e.preventDefault()
    if (username === 'paguyuban hadroh' && password === 'admin42443') {
      alert('Login Berhasil!')
      navigate('/admin')
    } else {
      alert('Username atau Password salah!')
    }
  }

  return (
    <div className="container-full-page animasi-muncul">
      <div className="login-box" style={{ display: 'flex', flexDirection: 'column', alignItems: 'stretch' }}>
        
        {/* ⬅️ Tombol Kembali ke Beranda Pengunjung */}
        <button 
          onClick={() => navigate('/')} 
          style={{ 
            background: '#1e293b', 
            color: '#fff', 
            border: '1px solid #334155', 
            padding: '10px 18px', 
            borderRadius: '8px', 
            cursor: 'pointer', 
            marginBottom: '25px', 
            fontWeight: 'bold',
            alignSelf: 'flex-start'
          }}
        >
          ⬅ Masuk Sebagai Pengunjung
        </button>
        
        <h2 style={{ fontSize: '28px', color: '#3b82f6', textAlign: 'center', marginBottom: '30px' }}>
          🔐 Login Panel Admin
        </h2>
        
        <form onSubmit={handleLogin}>
          <div className="input-group">
            <label>Username Admin:</label>
            <input 
              type="text" 
              className="input-dark" 
              required 
              value={username} 
              onChange={e => setUsername(e.target.value)} 
              placeholder="Masukkan username..." 
            />
          </div>
          <div className="input-group">
            <label>Password:</label>
            <input 
              type="password" 
              className="input-dark" 
              required 
              value={password} 
              onChange={e => setPassword(e.target.value)} 
              placeholder="Masukkan password..." 
            />
          </div>
          <button 
            type="submit" 
            style={{ 
              width: '100%', 
              padding: '15px', 
              backgroundColor: '#3b82f6', 
              color: 'white', 
              border: 'none', 
              borderRadius: '10px', 
              fontSize: '16px', 
              fontWeight: 'bold', 
              cursor: 'pointer',
              marginTop: '10px'
            }}
          >
            Masuk Sekarang ➔
          </button>
        </form>
      </div>
    </div>
  )
}

export default Login