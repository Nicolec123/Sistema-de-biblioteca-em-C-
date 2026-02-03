import { useState, useEffect } from 'react'
import type { Usuario, CriarUsuarioRequest, AtualizarUsuarioRequest } from '../types/api'
import { usuariosApi } from '../api/biblioteca'

function formatarData(s: string) {
  try {
    return new Date(s).toLocaleDateString('pt-BR')
  } catch {
    return s
  }
}

export function Usuarios() {
  const [usuarios, setUsuarios] = useState<Usuario[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [modal, setModal] = useState<'criar' | 'editar' | null>(null)
  const [editando, setEditando] = useState<Usuario | null>(null)
  const [form, setForm] = useState<CriarUsuarioRequest & { id?: number }>({
    nome: '',
    email: '',
    telefone: null,
    documento: null,
  })

  const carregar = async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await usuariosApi.listar()
      setUsuarios(data)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Erro ao carregar usuários')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    carregar()
  }, [])

  const abrirCriar = () => {
    setForm({ nome: '', email: '', telefone: null, documento: null })
    setEditando(null)
    setModal('criar')
  }

  const abrirEditar = (u: Usuario) => {
    setForm({
      id: u.id,
      nome: u.nome,
      email: u.email,
      telefone: u.telefone ?? null,
      documento: u.documento ?? null,
    })
    setEditando(u)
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
      await usuariosApi.criar({
        nome: form.nome,
        email: form.email,
        telefone: form.telefone || undefined,
        documento: form.documento || undefined,
      })
      fecharModal()
      carregar()
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Erro ao criar usuário')
    }
  }

  const salvarEditar = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!editando) return
    setError(null)
    try {
      await usuariosApi.atualizar(editando.id, {
        nome: form.nome,
        email: form.email,
        telefone: form.telefone ?? undefined,
        documento: form.documento ?? undefined,
      })
      fecharModal()
      carregar()
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Erro ao atualizar usuário')
    }
  }

  const remover = async (id: number) => {
    if (!confirm('Remover este usuário?')) return
    setError(null)
    try {
      await usuariosApi.remover(id)
      carregar()
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Erro ao remover usuário')
    }
  }

  if (loading) return <div className="loading">Carregando usuários...</div>

  return (
    <>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1rem' }}>
        <h1 className="page-title">Usuários</h1>
        <button type="button" className="btn-primary" onClick={abrirCriar}>
          Novo usuário
        </button>
      </div>

      {error && (
        <div className="alert alert-error">{error}</div>
      )}

      <div className="card table-wrap">
        {usuarios.length === 0 ? (
          <div className="empty">Nenhum usuário cadastrado.</div>
        ) : (
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Nome</th>
                <th>Email</th>
                <th>Telefone</th>
                <th>Cadastro</th>
                <th>Status</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {usuarios.map((u) => (
                <tr key={u.id}>
                  <td>{u.id}</td>
                  <td>{u.nome}</td>
                  <td>{u.email}</td>
                  <td>{u.telefone ?? '—'}</td>
                  <td>{formatarData(u.dataCadastro)}</td>
                  <td>
                    <span className={u.ativo ? 'badge badge-success' : 'badge badge-danger'}>
                      {u.ativo ? 'Ativo' : 'Inativo'}
                    </span>
                  </td>
                  <td>
                    <div className="action-cell">
                      <button type="button" className="btn-secondary" onClick={() => abrirEditar(u)}>
                        Editar
                      </button>
                      <button type="button" className="btn-danger" onClick={() => remover(u.id)}>
                        Remover
                      </button>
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
            <h2>Novo usuário</h2>
            <form onSubmit={salvarCriar}>
              <div className="form-group">
                <label>Nome *</label>
                <input
                  value={form.nome}
                  onChange={(e) => setForm((f) => ({ ...f, nome: e.target.value }))}
                  required
                />
              </div>
              <div className="form-group">
                <label>Email *</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                  required
                />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Telefone</label>
                  <input
                    value={form.telefone ?? ''}
                    onChange={(e) => setForm((f) => ({ ...f, telefone: e.target.value || null }))}
                  />
                </div>
                <div className="form-group">
                  <label>Documento</label>
                  <input
                    value={form.documento ?? ''}
                    onChange={(e) => setForm((f) => ({ ...f, documento: e.target.value || null }))}
                  />
                </div>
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
            <h2>Editar usuário</h2>
            <form onSubmit={salvarEditar}>
              <div className="form-group">
                <label>Nome *</label>
                <input
                  value={form.nome}
                  onChange={(e) => setForm((f) => ({ ...f, nome: e.target.value }))}
                  required
                />
              </div>
              <div className="form-group">
                <label>Email *</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                  required
                />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Telefone</label>
                  <input
                    value={form.telefone ?? ''}
                    onChange={(e) => setForm((f) => ({ ...f, telefone: e.target.value || null }))}
                  />
                </div>
                <div className="form-group">
                  <label>Documento</label>
                  <input
                    value={form.documento ?? ''}
                    onChange={(e) => setForm((f) => ({ ...f, documento: e.target.value || null }))}
                  />
                </div>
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
