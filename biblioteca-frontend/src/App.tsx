import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { Layout } from './components/Layout'
import { ProtectedRoute } from './components/ProtectedRoute'
import { Home } from './pages/Home'
import { Livros } from './pages/Livros'
import { Usuarios } from './pages/Usuarios'
import { Emprestimos } from './pages/Emprestimos'
import { Historico } from './pages/Historico'
import { Multas } from './pages/Multas'
import { Login } from './pages/Login'

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <Layout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Home />} />
            <Route path="livros" element={<Livros />} />
            <Route path="usuarios" element={<Usuarios />} />
            <Route path="emprestimos" element={<Emprestimos />} />
            <Route path="historico" element={<Historico />} />
            <Route path="multas" element={<Multas />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  )
}
