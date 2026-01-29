using NomeDoProjeto.Models;

namespace NomeDoProjeto.Servicos;

/// <summary>
/// Serviço responsável pelo controle de empréstimos de livros.
/// Registra retiradas, devoluções e consultas de histórico.
/// Depende dos serviços de Livros e Usuários para validar e atualizar disponibilidade.
/// </summary>
public class ServicoEmprestimos
{
    private readonly List<Emprestimo> _emprestimos = new();
    private int _proximoId = 1;

    // Referências aos outros serviços para manter consistência (livro disponível/indisponível).
    private readonly ServicoLivros _servicoLivros;
    private readonly ServicoUsuarios _servicoUsuarios;

    /// <summary>
    /// Número padrão de dias para devolução (ex: 14 dias).
    /// Usado para calcular DataPrevistaDevolucao ao registrar o empréstimo.
    /// </summary>
    public int DiasParaDevolucao { get; set; } = 14;

    /// <summary>
    /// Construtor que recebe os serviços de livros e usuários (injeção de dependência simples).
    /// Assim o ServicoEmprestimos pode marcar livro como emprestado/disponível e validar usuário/livro.
    /// </summary>
    public ServicoEmprestimos(ServicoLivros servicoLivros, ServicoUsuarios servicoUsuarios)
    {
        _servicoLivros = servicoLivros ?? throw new ArgumentNullException(nameof(servicoLivros));
        _servicoUsuarios = servicoUsuarios ?? throw new ArgumentNullException(nameof(servicoUsuarios));
    }

    /// <summary>
    /// Registra um novo empréstimo: livro sai para o usuário.
    /// Valida se o livro existe e está disponível e se o usuário existe e está ativo.
    /// </summary>
    /// <param name="livroId">ID do livro a ser emprestado.</param>
    /// <param name="usuarioId">ID do usuário que está levando o livro.</param>
    /// <returns>O empréstimo criado ou null se a operação não for válida.</returns>
    public Emprestimo? RegistrarEmprestimo(int livroId, int usuarioId)
    {
        var livro = _servicoLivros.ObterPorId(livroId);
        var usuario = _servicoUsuarios.ObterPorId(usuarioId);

        if (livro == null) return null; // Livro não encontrado
        if (usuario == null) return null; // Usuário não encontrado
        if (!livro.Disponivel) return null; // Livro já emprestado
        if (!usuario.Ativo) return null; // Usuário inativo não pode emprestar

        var dataEmprestimo = DateTime.Now;
        var dataPrevista = dataEmprestimo.AddDays(DiasParaDevolucao);

        var emprestimo = new Emprestimo
        {
            Id = _proximoId++,
            LivroId = livroId,
            UsuarioId = usuarioId,
            DataEmprestimo = dataEmprestimo,
            DataPrevistaDevolucao = dataPrevista
        };

        _emprestimos.Add(emprestimo);
        _servicoLivros.MarcarComoEmprestado(livroId); // Atualiza disponibilidade do livro
        return emprestimo;
    }

    /// <summary>
    /// Registra a devolução de um livro (finaliza o empréstimo).
    /// A data de devolução é preenchida e o livro volta a ficar disponível.
    /// </summary>
    /// <param name="emprestimoId">ID do empréstimo a ser finalizado.</param>
    /// <returns>true se a devolução foi registrada; false se empréstimo não encontrado ou já devolvido.</returns>
    public bool RegistrarDevolucao(int emprestimoId)
    {
        var emprestimo = ObterPorId(emprestimoId);
        if (emprestimo == null || emprestimo.Devolvido) return false;

        emprestimo.DataDevolucao = DateTime.Now;
        _servicoLivros.MarcarComoDisponivel(emprestimo.LivroId);
        return true;
    }

    /// <summary>
    /// Devolve pelo ID do livro (útil quando o atendente só tem o livro em mãos).
    /// Finaliza o primeiro empréstimo em aberto desse livro.
    /// </summary>
    /// <returns>O empréstimo que foi devolvido, ou null se não houver empréstimo em aberto para o livro.</returns>
    public Emprestimo? RegistrarDevolucaoPorLivro(int livroId)
    {
        var aberto = _emprestimos.FirstOrDefault(e => e.LivroId == livroId && !e.Devolvido);
        if (aberto == null) return null;
        if (!RegistrarDevolucao(aberto.Id)) return null;
        return ObterPorId(aberto.Id);
    }

    /// <summary>
    /// Retorna um empréstimo pelo ID.
    /// </summary>
    public Emprestimo? ObterPorId(int id) => _emprestimos.FirstOrDefault(e => e.Id == id);

    /// <summary>
    /// Lista todos os empréstimos (histórico completo).
    /// </summary>
    public IReadOnlyList<Emprestimo> ListarTodos() => _emprestimos.AsReadOnly();

    /// <summary>
    /// Lista apenas empréstimos em aberto (livro ainda não devolvido).
    /// </summary>
    public IReadOnlyList<Emprestimo> ListarEmAberto() =>
        _emprestimos.Where(e => !e.Devolvido).ToList().AsReadOnly();

    /// <summary>
    /// Lista empréstimos em aberto de um determinado usuário.
    /// </summary>
    public IReadOnlyList<Emprestimo> ListarEmAbertoPorUsuario(int usuarioId) =>
        _emprestimos.Where(e => e.UsuarioId == usuarioId && !e.Devolvido).ToList().AsReadOnly();

    /// <summary>
    /// Lista empréstimos (em aberto ou todos) de um livro específico.
    /// </summary>
    public IReadOnlyList<Emprestimo> ListarPorLivro(int livroId, bool apenasEmAberto = false) =>
        _emprestimos
            .Where(e => e.LivroId == livroId && (!apenasEmAberto || !e.Devolvido))
            .ToList().AsReadOnly();

    /// <summary>
    /// Verifica se um livro está emprestado no momento (tem empréstimo em aberto).
    /// </summary>
    public bool LivroEstaEmprestado(int livroId) =>
        _emprestimos.Any(e => e.LivroId == livroId && !e.Devolvido);
}
