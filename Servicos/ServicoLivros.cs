using NomeDoProjeto.Models;

namespace NomeDoProjeto.Servicos;

/// <summary>
/// Serviço responsável pelo controle de livros na biblioteca.
/// Oferece operações de cadastro, listagem, busca, atualização e remoção.
/// Os dados são mantidos em memória (lista) para simplificar o exemplo.
/// </summary>
public class ServicoLivros
{
    // Lista em memória que simula o "banco de dados" de livros.
    // Em um sistema real, isso seria substituído por acesso a banco de dados (ex: SQL Server, SQLite).
    private readonly List<Livro> _livros = new();

    // Contador para gerar IDs únicos sequenciais.
    // Cada novo livro recebe o próximo número.
    private int _proximoId = 1;

    /// <summary>
    /// Cadastra um novo livro no sistema.
    /// O ID é gerado automaticamente e o livro inicia como disponível.
    /// </summary>
    /// <param name="titulo">Título do livro (obrigatório).</param>
    /// <param name="autor">Nome do autor (obrigatório).</param>
    /// <param name="isbn">ISBN opcional.</param>
    /// <param name="anoPublicacao">Ano de publicação opcional.</param>
    /// <param name="editora">Editora opcional.</param>
    /// <returns>O livro cadastrado com o ID atribuído.</returns>
    public Livro Cadastrar(string titulo, string autor, string? isbn = null, int? anoPublicacao = null, string? editora = null)
    {
        // Validação básica: título e autor não podem ser vazios.
        if (string.IsNullOrWhiteSpace(titulo))
            throw new ArgumentException("O título do livro é obrigatório.", nameof(titulo));
        if (string.IsNullOrWhiteSpace(autor))
            throw new ArgumentException("O autor do livro é obrigatório.", nameof(autor));

        var novoLivro = new Livro
        {
            Id = _proximoId++,
            Titulo = titulo.Trim(),
            Autor = autor.Trim(),
            Isbn = string.IsNullOrWhiteSpace(isbn) ? null : isbn.Trim(),
            AnoPublicacao = anoPublicacao,
            Editora = string.IsNullOrWhiteSpace(editora) ? null : editora.Trim(),
            Disponivel = true
        };

        _livros.Add(novoLivro);
        return novoLivro;
    }

    /// <summary>
    /// Retorna todos os livros cadastrados, na ordem em que foram inseridos.
    /// </summary>
    public IReadOnlyList<Livro> ListarTodos() => _livros.AsReadOnly();

    /// <summary>
    /// Retorna apenas os livros que estão disponíveis para empréstimo.
    /// </summary>
    public IReadOnlyList<Livro> ListarDisponiveis() =>
        _livros.Where(l => l.Disponivel).ToList().AsReadOnly();

    /// <summary>
    /// Busca um livro pelo ID.
    /// </summary>
    /// <param name="id">ID do livro.</param>
    /// <returns>O livro encontrado ou null se não existir.</returns>
    public Livro? ObterPorId(int id) => _livros.FirstOrDefault(l => l.Id == id);

    /// <summary>
    /// Busca livros pelo título (contém o texto, sem diferenciar maiúsculas/minúsculas).
    /// </summary>
    public IReadOnlyList<Livro> BuscarPorTitulo(string titulo)
    {
        if (string.IsNullOrWhiteSpace(titulo)) return Array.Empty<Livro>();
        var termo = titulo.Trim();
        return _livros.Where(l => l.Titulo.Contains(termo, StringComparison.OrdinalIgnoreCase)).ToList().AsReadOnly();
    }

    /// <summary>
    /// Busca livros pelo nome do autor.
    /// </summary>
    public IReadOnlyList<Livro> BuscarPorAutor(string autor)
    {
        if (string.IsNullOrWhiteSpace(autor)) return Array.Empty<Livro>();
        var termo = autor.Trim();
        return _livros.Where(l => l.Autor.Contains(termo, StringComparison.OrdinalIgnoreCase)).ToList().AsReadOnly();
    }

    /// <summary>
    /// Atualiza os dados de um livro existente (exceto o ID).
    /// Não altera a disponibilidade; use MarcarComoEmprestado/Disponivel no fluxo de empréstimo.
    /// </summary>
    public bool Atualizar(int id, string? titulo = null, string? autor = null, string? isbn = null, int? anoPublicacao = null, string? editora = null)
    {
        var livro = ObterPorId(id);
        if (livro == null) return false;

        if (!string.IsNullOrWhiteSpace(titulo)) livro.Titulo = titulo.Trim();
        if (!string.IsNullOrWhiteSpace(autor)) livro.Autor = autor.Trim();
        if (isbn != null) livro.Isbn = string.IsNullOrWhiteSpace(isbn) ? null : isbn.Trim();
        if (anoPublicacao.HasValue) livro.AnoPublicacao = anoPublicacao;
        if (editora != null) livro.Editora = string.IsNullOrWhiteSpace(editora) ? null : editora.Trim();
        return true;
    }

    /// <summary>
    /// Marca o livro como emprestado (não disponível).
    /// Chamado quando um empréstimo é registrado.
    /// </summary>
    public bool MarcarComoEmprestado(int id)
    {
        var livro = ObterPorId(id);
        if (livro == null || !livro.Disponivel) return false;
        livro.Disponivel = false;
        return true;
    }

    /// <summary>
    /// Marca o livro como disponível novamente (devolvido).
    /// Chamado quando um empréstimo é finalizado (devolução).
    /// </summary>
    public bool MarcarComoDisponivel(int id)
    {
        var livro = ObterPorId(id);
        if (livro == null) return false;
        livro.Disponivel = true;
        return true;
    }

    /// <summary>
    /// Remove um livro do cadastro.
    /// Em um sistema real, poderia ser "exclusão lógica" (inativo) em vez de remoção física.
    /// </summary>
    /// <param name="id">ID do livro a remover.</param>
    /// <returns>true se removeu; false se não encontrou ou livro está emprestado.</returns>
    public bool Remover(int id)
    {
        var livro = ObterPorId(id);
        if (livro == null || !livro.Disponivel) return false;
        _livros.Remove(livro);
        return true;
    }
}
