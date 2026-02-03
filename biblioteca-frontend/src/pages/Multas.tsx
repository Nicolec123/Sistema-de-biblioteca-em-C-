import { useState, useEffect } from 'react'
import type { Multa } from '../types/api'
import { multasApi } from '../api/biblioteca'
import { useAuth } from '../context/AuthContext'

function formatarData(s: string) {
  try {
    return new Date(s).toLocaleDateString('pt-BR')
  } catch {
    return s
  }
}

function formatarMoeda(valor: number) {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(valor)
}

export function Multas() {
  const [multas, setMultas] = useState<Multa[]>([])
  const [pendentes, setPendentes] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const { isAdmin } = useAuth()

  const carregar = () => {
    setError(null)
    multasApi
      .listar(pendentes)
      .then(setMultas)
      .catch((e) => setError(e instanceof Error ? e.message : 'Erro ao carregar multas'))
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    setLoading(true)
    carregar()
  }, [pendentes])

  const marcarPago = async (id: number) => {
    if (!isAdmin) return
    setError(null)
    try {
      await multasApi.marcarComoPago(id)
      carregar()
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Erro ao marcar como pago')
    }
  }

  return (
    <>
      <h1 className="page-title">Multas por atraso</h1>
      <p style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}>
        Multas geradas quando a devolução é feita após a data prevista.
      </p>
      {error && (
        <div className="alert alert-error">{error}</div>
      )}
      <div className="tabs" style={{ marginBottom: '1rem' }}>
        <button
          type="button"
          className={!pendentes ? 'active' : ''}
          onClick={() => setPendentes(false)}
        >
          Todas
        </button>
        <button
          type="button"
          className={pendentes ? 'active' : ''}
          onClick={() => setPendentes(true)}
        >
          Pendentes
        </button>
      </div>
      <div className="card table-wrap">
        {loading ? (
          <div className="loading">Carregando multas...</div>
        ) : multas.length === 0 ? (
          <div className="empty">
            {pendentes ? 'Nenhuma multa pendente.' : 'Nenhuma multa registrada.'}
          </div>
        ) : (
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Empréstimo</th>
                <th>Usuário</th>
                <th>Dias atraso</th>
                <th>Valor</th>
                <th>Data geração</th>
                <th>Status</th>
                {isAdmin && <th>Ação</th>}
              </tr>
            </thead>
            <tbody>
              {multas.map((m) => (
                <tr key={m.id}>
                  <td>{m.id}</td>
                  <td>#{m.emprestimoId}</td>
                  <td>{m.nomeUsuario ?? `#${m.usuarioId}`}</td>
                  <td>{m.diasAtraso}</td>
                  <td>{formatarMoeda(m.valor)}</td>
                  <td>{formatarData(m.dataGeracao)}</td>
                  <td>
                    <span className={m.pago ? 'badge badge-success' : 'badge badge-danger'}>
                      {m.pago ? 'Pago' : 'Pendente'}
                    </span>
                  </td>
                  {isAdmin && (
                    <td>
                      {!m.pago && (
                        <button
                          type="button"
                          className="btn-primary"
                          onClick={() => marcarPago(m.id)}
                        >
                          Marcar pago
                        </button>
                      )}
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </>
  )
}
