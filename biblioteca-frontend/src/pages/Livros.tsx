import { useState, useEffect } from 'react'
import type { Livro, CriarLivroRequest, AtualizarLivroRequest } from '../types/api'
import { livrosApi } from '../api/biblioteca'

export function Livros() {
  const [livros, setLivros] = useState<Livro[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [modal, setModal] = useState<'criar' | 'editar' | null>(null)
  const [editando, setEditando] = useState<Livro | null>(null)
  const [form, setForm] = useState<CriarLivroRequest & { id?: number }>({
    titulo: '',
    autor: '',
    isbn: null,
    anoPublicacao: null,
    editora: null,
  })

  const carregar = async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await livrosApi.listar()
      setLivros(data)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Erro ao carregar livros')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    carregar()
  }, [])

  const abrirCriar = () => {
    setForm({ titulo: '', autor: '', isbn: null, anoPublicacao: null, editora: null })
    setEditando(null)
    setModal('criar')
  }

  const abrirEditar = (livro: Livro) => {
    setForm({
      id: livro.id,
      titulo: livro.titulo,
      autor: livro.autor,
      isbn: livro.isbn ?? null,
      anoPublicacao: livro.anoPublicacao ?? null,
      editora: livro.editora ?? null,
    })
    setEditando(livro)
    setModal('editar')
  }

  const fecharModal = () => {
    setModal(null)
    setEditando(null)
  }

  const salvarCriar = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    try {
      await livrosApi.criar({
        titulo: form.titulo,
        autor: form.autor,
        isbn: form.isbn || undefined,
        anoPublicacao: form.anoPublicacao ?? undefined,
        editora: form.editora || undefined,
      })
      fecharModal()
      carregar()
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Erro ao criar livro')
    }
  }

  const salvarEditar = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!editando) return
    setError(null)
    try {
      await livrosApi.atualizar(editando.id, {
        titulo: form.titulo,
        autor: form.autor,
        isbn: form.isbn ?? undefined,
        anoPublicacao: form.anoPublicacao ?? undefined,
        editora: form.editora ?? undefined,
      })
      fecharModal()
      carregar()
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Erro ao atualizar livro')
    }
  }

  const remover = async (id: number) => {
    if (!confirm('Remover este livro?')) return
    setError(null)
    try {
      await livrosApi.remover(id)
      carregar()
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Erro ao remover livro')
    }
  }

  if (loading) return <div className="loading">Carregando livros...</div>

  return (
    <>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1rem' }}>
        <h1 className="page-title">Livros</h1>
        <button type="button" className="btn-primary" onClick={abrirCriar}>
          Novo livro
        </button>
      </div>

      {error && (
        <div className="alert alert-error">{error}</div>
      )}

      <div className="card table-wrap">
        {livros.length === 0 ? (
          <div className="empty">Nenhum livro cadastrado.</div>
        ) : (
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Título</th>
                <th>Autor</th>
                <th>Ano</th>
                <th>Status</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {livros.map((l) => (
                <tr key={l.id}>
                  <td>{l.id}</td>
                  <td>{l.titulo}</td>
                  <td>{l.autor}</td>
                  <td>{l.anoPublicacao ?? '—'}</td>
                  <td>
                    <span className={l.disponivel ? 'badge badge-success' : 'badge badge-danger'}>
                      {l.disponivel ? 'Disponível' : 'Emprestado'}
                    </span>
                  </td>
                  <td>
                    <div className="action-cell">
                      <button type="button" className="btn-secondary" onClick={() => abrirEditar(l)}>
                        Editar
                      </button>
                      {l.disponivel && (
                        <button type="button" className="btn-danger" onClick={() => remover(l.id)}>
                          Remover
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {modal === 'criar' && (
        <div className="modal-overlay" onClick={fecharModal}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>Novo livro</h2>
            <form onSubmit={salvarCriar}>
              <div className="form-group">
                <label>Título *</label>
                <input
                  value={form.titulo}
                  onChange={(e) => setForm((f) => ({ ...f, titulo: e.target.value }))}
                  required
                />
              </div>
              <div className="form-group">
                <label>Autor *</label>
                <input
                  value={form.autor}
                  onChange={(e) => setForm((f) => ({ ...f, autor: e.target.value }))}
                  required
                />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>ISBN</label>
                  <input
                    value={form.isbn ?? ''}
                    onChange={(e) => setForm((f) => ({ ...f, isbn: e.target.value || null }))}
                  />
                </div>
                <div className="form-group">
                  <label>Ano publicação</label>
                  <input
                    type="number"
                    value={form.anoPublicacao ?? ''}
                    onChange={(e) =>
                      setForm((f) => ({
                        ...f,
                        anoPublicacao: e.target.value ? parseInt(e.target.value, 10) : null,
                      }))
                    }
                  />
                </div>
              </div>
              <div className="form-group">
                <label>Editora</label>
                <input
                  value={form.editora ?? ''}
                  onChange={(e) => setForm((f) => ({ ...f, editora: e.target.value || null }))}
                />
              </div>
              <div className="modal-actions">
                <button type="button" className="btn-secondary" onClick={fecharModal}>
                  Cancelar
                </button>
                <button type="submit" className="btn-primary">
                  Criar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {modal === 'editar' && editando && (
        <div className="modal-overlay" onClick={fecharModal}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>Editar livro</h2>
            <form onSubmit={salvarEditar}>
              <div className="form-group">
                <label>Título *</label>
                <input
                  value={form.titulo}
                  onChange={(e) => setForm((f) => ({ ...f, titulo: e.target.value }))}
                  required
                />
              </div>
              <div className="form-group">
                <label>Autor *</label>
                <input
                  value={form.autor}
                  onChange={(e) => setForm((f) => ({ ...f, autor: e.target.value }))}
                  required
                />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>ISBN</label>
                  <input
                    value={form.isbn ?? ''}
                    onChange={(e) => setForm((f) => ({ ...f, isbn: e.target.value || null }))}
                  />
                </div>
                <div className="form-group">
                  <label>Ano publicação</label>
                  <input
                    type="number"
                    value={form.anoPublicacao ?? ''}
                    onChange={(e) =>
                      setForm((f) => ({
                        ...f,
                        anoPublicacao: e.target.value ? parseInt(e.target.value, 10) : null,
                      }))
                    }
                  />
                </div>
              </div>
              <div className="form-group">
                <label>Editora</label>
                <input
                  value={form.editora ?? ''}
                  onChange={(e) => setForm((f) => ({ ...f, editora: e.target.value || null }))}
                />
              </div>
              <div className="modal-actions">
                <button type="button" className="btn-secondary" onClick={fecharModal}>
                  Cancelar
                </button>
                <button type="submit" className="btn-primary">
                  Salvar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  )
}
