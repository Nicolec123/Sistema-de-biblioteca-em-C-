import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { authApi } from '../api/biblioteca'

export function Login() {
  const [login, setLogin] = useState('')
  const [senha, setSenha] = useState('')
  const [erro, setErro] = useState<string | null>(null)
  const [carregando, setCarregando] = useState(false)
  const { login: setAuth } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErro(null)
    if (!login.trim() || !senha) {
      setErro('Informe login e senha.')
      return
    }
    setCarregando(true)
    try {
      const res = await authApi.login({ login: login.trim(), senha })
      setAuth(res.token, res.conta)
      navigate('/', { replace: true })
    } catch (err) {
      setErro(err instanceof Error ? err.message : 'Login ou senha inválidos.')
    } finally {
      setCarregando(false)
    }
  }

  return (
    <div className="login-page">
      <div className="login-card card">
        <h1 className="page-title">Sistema de Biblioteca</h1>
        <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
          Entre com sua conta para acessar o sistema.
        </p>
        <form onSubmit={handleSubmit}>
          {erro && (
            <div className="alert alert-error" style={{ marginBottom: '1rem' }}>
              {erro}
            </div>
          )}
          <div className="form-group">
            <label>Login</label>
            <input
              type="text"
              value={login}
              onChange={(e) => setLogin(e.target.value)}
              placeholder="Ex: admin"
              autoComplete="username"
              autoFocus
            />
          </div>
          <div className="form-group">
            <label>Senha</label>
            <input
              type="password"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              placeholder="Senha"
              autoComplete="current-password"
            />
          </div>
          <div className="form-actions">
            <button type="submit" className="btn-primary" disabled={carregando}>
              {carregando ? 'Entrando...' : 'Entrar'}
            </button>
          </div>
        </form>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '1rem' }}>
          <strong>Contas de teste:</strong><br />
          • Login: <strong>admin</strong> — Senha: <strong>admin123</strong> (Admin)<br />
          • Login: <strong>user</strong> — Senha: <strong>user123</strong> (User)
        </p>
        <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
          Certifique-se de que a API está rodando (dotnet run na pasta NomeDoProjeto).
        </p>
      </div>
    </div>
  )
}
