import { useState, useEffect } from 'react'
import type { Emprestimo } from '../types/api'
import { emprestimosApi } from '../api/biblioteca'

function formatarData(s: string) {
  try {
    return new Date(s).toLocaleDateString('pt-BR')
  } catch {
    return s
  }
}

export function Historico() {
  const [emprestimos, setEmprestimos] = useState<Emprestimo[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    setError(null)
    emprestimosApi
      .listarHistorico()
      .then((lista) =>
        setEmprestimos(
          [...lista].sort(
            (a, b) =>
              new Date(b.dataDevolucao ?? 0).getTime() -
              new Date(a.dataDevolucao ?? 0).getTime()
          )
        )
      )
      .catch((e) => setError(e instanceof Error ? e.message : 'Erro ao carregar histórico'))
      .finally(() => setLoading(false))
  }, [])

  if (loading) {
    return <div className="loading">Carregando histórico...</div>
  }

  return (
    <>
      <h1 className="page-title">Histórico de empréstimos</h1>
      <p style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}>
        Empréstimos já devolvidos, com livro e usuário para consulta.
      </p>
      {error && (
        <div className="alert alert-error">{error}</div>
      )}
      <div className="card table-wrap">
        {emprestimos.length === 0 ? (
          <div className="empty">Nenhum empréstimo no histórico.</div>
        ) : (
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Livro</th>
                <th>Usuário</th>
                <th>Data empréstimo</th>
                <th>Previsão devolução</th>
                <th>Data devolução</th>
              </tr>
            </thead>
            <tbody>
              {emprestimos.map((emp) => (
                <tr key={emp.id}>
                  <td>{emp.id}</td>
                  <td>{emp.tituloLivro ?? `#${emp.livroId}`}</td>
                  <td>{emp.nomeUsuario ?? `#${emp.usuarioId}`}</td>
                  <td>{formatarData(emp.dataEmprestimo)}</td>
                  <td>{formatarData(emp.dataPrevistaDevolucao)}</td>
                  <td>{emp.dataDevolucao ? formatarData(emp.dataDevolucao) : '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </>
  )
}
