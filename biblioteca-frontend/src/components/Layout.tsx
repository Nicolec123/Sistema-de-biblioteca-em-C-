import { Outlet, NavLink } from 'react-router-dom/dist'

export function Layout() {
  return (
    <div className="app">
      <nav className="nav">
        <h1 className="nav-title">
          <NavLink to="/">Biblioteca</NavLink>
        </h1>
        <div className="nav-links">
          <NavLink to="/livros" className={({ isActive }) => (isActive ? 'active' : '')}>
            Livros
          </NavLink>
          <NavLink to="/usuarios" className={({ isActive }) => (isActive ? 'active' : '')}>
            Usuários
          </NavLink>
          <NavLink to="/emprestimos" className={({ isActive }) => (isActive ? 'active' : '')}>
            Empréstimos
          </NavLink>
        </div>
      </nav>
      <main className="main">
        <Outlet />
      </main>
    </div>
  )
}
