export function Home() {
  return (
    <>
      <h1 className="page-title">Sistema de Biblioteca</h1>
      <div className="card">
        <p>Use o menu acima para gerenciar:</p>
        <ul>
          <li><strong>Livros</strong> — cadastrar, editar, listar e remover livros</li>
          <li><strong>Usuários</strong> — cadastrar, editar e listar usuários</li>
          <li><strong>Empréstimos</strong> — registrar empréstimos e devoluções</li>
        </ul>
        <p style={{ color: 'var(--text-muted)', marginTop: '1rem' }}>
          Certifique-se de que a API está rodando em <code>http://localhost:5000</code> (dotnet run no NomeDoProjeto).
        </p>
      </div>
    </>
  )
}
