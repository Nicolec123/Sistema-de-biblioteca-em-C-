import { useState, useEffect } from 'react'
import type { Emprestimo, Livro, Usuario } from '../types/api'
import { emprestimosApi, livrosApi, usuariosApi } from '../api/biblioteca'

function formatarData(s: string) {
  try {
    return new Date(s).toLocaleDateString('pt-BR')
  } catch {
    return s
  }
}

export function Emprestimos() {
  const [emprestimos, setEmprestimos] = useState<Emprestimo[]>([])
  const [emAberto, setEmAberto] = useState(true)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [livros, setLivros] = useState<Livro[]>([])
  const [usuarios, setUsuarios] = useState<Usuario[]>([])
  const [modalNovo, setModalNovo] = useState(false)
  const [form, setForm] = useState({ livroId: 0, usuarioId: 0 })

  const carregarEmprestimos = async () => {
    setError(null)
    try {
      const data = emAberto
        ? await emprestimosApi.listarEmAberto()
        : await emprestimosApi.listar()
      setEmprestimos(data)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Erro ao carregar empréstimos')
    }
  }

  const carregarCombos = async () => {
    try {
      const [l, u] = await Promise.all([
        livrosApi.listarDisponiveis(),
        usuariosApi.listarAtivos(),
      ])
      setLivros(l)
      setUsuarios(u)
    } catch {
      // ignora; combos usados só no modal
    }
  }

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    Promise.all([carregarEmprestimos(), carregarCombos()]).finally(() => {
      if (!cancelled) setLoading(false)
    })
    return () => {
      cancelled = true
    }
  }, [emAberto])

  const abrirNovo = () => {
    setForm({
      livroId: livros[0]?.id ?? 0,
      usuarioId: usuarios[0]?.id ?? 0,
    })
    setModalNovo(true)
    carregarCombos()
  }

  const registrarEmprestimo = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.livroId || !form.usuarioId) return
    setError(null)
    try {
      await emprestimosApi.registrar({ livroId: form.livroId, usuarioId: form.usuarioId })
      setModalNovo(false)
      carregarEmprestimos()
      carregarCombos()
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Erro ao registrar empréstimo')
    }
  }

  const devolver = async (id: number) => {
    setError(null)
    try {
      await emprestimosApi.devolver(id)
      carregarEmprestimos()
      carregarCombos()
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Erro ao devolver')
    }
  }

  if (loading && emprestimos.length === 0) {
    return <div className="loading">Carregando empréstimos...</div>
  }

  return (
    <>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1rem' }}>
        <h1 className="page-title">Empréstimos</h1>
        <button type="button" className="btn-primary" onClick={abrirNovo}>
          Novo empréstimo
        </button>
      </div>

      {error && (
        <div className="alert alert-error">{error}</div>
      )}

      <div className="tabs">
        <button
          type="button"
          className={emAberto ? 'active' : ''}
          onClick={() => setEmAberto(true)}
        >
          Em aberto
        </button>
        <button
          type="button"
          className={!emAberto ? 'active' : ''}
          onClick={() => setEmAberto(false)}
        >
          Todos
        </button>
      </div>

      <div className="card table-wrap">
        {emprestimos.length === 0 ? (
          <div className="empty">
            {emAberto ? 'Nenhum empréstimo em aberto.' : 'Nenhum empréstimo registrado.'}
          </div>
        ) : (
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Livro ID</th>
                <th>Usuário ID</th>
                <th>Data empréstimo</th>
                <th>Previsão devolução</th>
                {!emAberto && <th>Data devolução</th>}
                {emAberto && <th>Ação</th>}
              </tr>
            </thead>
            <tbody>
              {emprestimos.map((emp) => (
                <tr key={emp.id}>
                  <td>{emp.id}</td>
                  <td>{emp.livroId}</td>
                  <td>{emp.usuarioId}</td>
                  <td>{formatarData(emp.dataEmprestimo)}</td>
                  <td>{formatarData(emp.dataPrevistaDevolucao)}</td>
                  {!emAberto && (
                    <td>{emp.dataDevolucao ? formatarData(emp.dataDevolucao) : '—'}</td>
                  )}
                  {emAberto && (
                    <td>
                      <button
                        type="button"
                        className="btn-primary"
                        onClick={() => devolver(emp.id)}
                      >
                        Devolver
                      </button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {modalNovo && (
        <div className="modal-overlay" onClick={() => setModalNovo(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>Novo empréstimo</h2>
            <form onSubmit={registrarEmprestimo}>
              <div className="form-group">
                <label>Livro *</label>
                <select
                  value={form.livroId}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, livroId: parseInt(e.target.value, 10) }))
                  }
                  required
                >
                  <option value={0}>Selecione...</option>
                  {livros.map((l) => (
                    <option key={l.id} value={l.id}>
                      {l.titulo} — {l.autor}
                    </option>
                  ))}
                </select>
                {livros.length === 0 && (
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '0.25rem' }}>
                    Nenhum livro disponível. Cadastre livros ou aguarde devoluções.
                  </p>
                )}
              </div>
              <div className="form-group">
                <label>Usuário *</label>
                <select
                  value={form.usuarioId}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, usuarioId: parseInt(e.target.value, 10) }))
                  }
                  required
                >
                  <option value={0}>Selecione...</option>
                  {usuarios.map((u) => (
                    <option key={u.id} value={u.id}>
                      {u.nome} — {u.email}
                    </option>
                  ))}
                </select>
                {usuarios.length === 0 && (
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '0.25rem' }}>
                    Nenhum usuário ativo.
                  </p>
                )}
              </div>
              <div className="modal-actions">
                <button type="button" className="btn-secondary" onClick={() => setModalNovo(false)}>
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="btn-primary"
                  disabled={livros.length === 0 || usuarios.length === 0}
                >
                  Registrar empréstimo
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  )
}
