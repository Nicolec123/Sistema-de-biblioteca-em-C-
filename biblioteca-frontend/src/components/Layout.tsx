import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export function Layout() {
  const { conta, logout, isAdmin } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login', { replace: true })
  }

  return (
    <div className="app">
      <nav className="nav">
        <h1 className="nav-title">
          <NavLink to="/">Biblioteca</NavLink>
        </h1>
        <div className="nav-links">
          {isAdmin && (
            <>
              <NavLink to="/livros" className={({ isActive }) => (isActive ? 'active' : '')}>
                Livros
              </NavLink>
              <NavLink to="/usuarios" className={({ isActive }) => (isActive ? 'active' : '')}>
                Usuários
              </NavLink>
            </>
          )}
          <NavLink to="/emprestimos" className={({ isActive }) => (isActive ? 'active' : '')}>
            Empréstimos
          </NavLink>
          <NavLink to="/historico" className={({ isActive }) => (isActive ? 'active' : '')}>
            Histórico
          </NavLink>
          <NavLink to="/multas" className={({ isActive }) => (isActive ? 'active' : '')}>
            Multas
          </NavLink>
        </div>
        <div className="nav-user">
          <span className="nav-user-name">{conta?.nomeExibicao ?? conta?.login}</span>
          <span className="nav-user-role">({conta?.papel})</span>
          <button type="button" className="btn-secondary btn-logout" onClick={handleLogout}>
            Sair
          </button>
        </div>
      </nav>
      <main className="main">
        <Outlet />
      </main>
    </div>
  )
}
