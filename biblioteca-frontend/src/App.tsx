import { BrowserRouter, Routes, Route } from 'react-router-dom/dist'
import { Layout } from './components/Layout'
import { Home } from './pages/Home'
import { Livros } from './pages/Livros'
import { Usuarios } from './pages/Usuarios'
import { Emprestimos } from './pages/Emprestimos'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="livros" element={<Livros />} />
          <Route path="usuarios" element={<Usuarios />} />
          <Route path="emprestimos" element={<Emprestimos />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
