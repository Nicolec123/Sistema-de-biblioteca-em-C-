export function Home() {
  return (
    <>
      <h1 className="page-title">Sistema de Biblioteca</h1>
      <div className="card">
        <p>Sistema nível empresa com autenticação, permissões e multas por atraso.</p>
        <ul>
          <li><strong>Empréstimos</strong> — registrar empréstimos e devoluções</li>
          <li><strong>Histórico</strong> — consultar empréstimos já devolvidos</li>
          <li><strong>Multas</strong> — multas geradas automaticamente por atraso na devolução</li>
          <li><strong>Livros</strong> e <strong>Usuários</strong> — cadastro (visível apenas para Admin)</li>
        </ul>
        <p style={{ color: 'var(--text-muted)', marginTop: '1rem' }}>
          API em <code>http://localhost:5000</code> (dotnet run no NomeDoProjeto). Contas: <strong>admin</strong>/admin123, <strong>user</strong>/user123.
        </p>
      </div>
    </>
  )
}
