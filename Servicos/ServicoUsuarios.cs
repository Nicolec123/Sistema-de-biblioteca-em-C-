using NomeDoProjeto.Models;

namespace NomeDoProjeto.Servicos;

/// <summary>
/// Serviço responsável pelo controle de usuários (leitores) da biblioteca.
/// Oferece cadastro, listagem, busca, atualização e desativação de usuários.
/// Dados em memória para fins didáticos.
/// </summary>
public class ServicoUsuarios
{
    // Lista em memória que simula o cadastro de usuários.
    private readonly List<Usuario> _usuarios = new();
    private int _proximoId = 1;

    /// <summary>
    /// Cadastra um novo usuário no sistema.
    /// Nome e e-mail são obrigatórios; o usuário inicia ativo.
    /// </summary>
    /// <param name="nome">Nome completo do usuário.</param>
    /// <param name="email">E-mail para contato.</param>
    /// <param name="telefone">Telefone opcional.</param>
    /// <param name="documento">CPF/documento opcional.</param>
    /// <returns>O usuário cadastrado com o ID atribuído.</returns>
    public Usuario Cadastrar(string nome, string email, string? telefone = null, string? documento = null)
    {
        if (string.IsNullOrWhiteSpace(nome))
            throw new ArgumentException("O nome do usuário é obrigatório.", nameof(nome));
        if (string.IsNullOrWhiteSpace(email))
            throw new ArgumentException("O e-mail do usuário é obrigatório.", nameof(email));

        var novoUsuario = new Usuario
        {
            Id = _proximoId++,
            Nome = nome.Trim(),
            Email = email.Trim(),
            Telefone = string.IsNullOrWhiteSpace(telefone) ? null : telefone.Trim(),
            Documento = string.IsNullOrWhiteSpace(documento) ? null : documento.Trim(),
            DataCadastro = DateTime.Now,
            Ativo = true
        };

        _usuarios.Add(novoUsuario);
        return novoUsuario;
    }

    /// <summary>
    /// Retorna todos os usuários cadastrados.
    /// </summary>
    public IReadOnlyList<Usuario> ListarTodos() => _usuarios.AsReadOnly();

    /// <summary>
    /// Retorna apenas usuários ativos (que podem fazer empréstimos).
    /// </summary>
    public IReadOnlyList<Usuario> ListarAtivos() =>
        _usuarios.Where(u => u.Ativo).ToList().AsReadOnly();

    /// <summary>
    /// Busca um usuário pelo ID.
    /// </summary>
    public Usuario? ObterPorId(int id) => _usuarios.FirstOrDefault(u => u.Id == id);

    /// <summary>
    /// Busca usuários pelo nome (contém o texto).
    /// </summary>
    public IReadOnlyList<Usuario> BuscarPorNome(string nome)
    {
        if (string.IsNullOrWhiteSpace(nome)) return Array.Empty<Usuario>();
        var termo = nome.Trim();
        return _usuarios.Where(u => u.Nome.Contains(termo, StringComparison.OrdinalIgnoreCase)).ToList().AsReadOnly();
    }

    /// <summary>
    /// Busca usuário pelo e-mail (primeira ocorrência).
    /// Útil para evitar cadastro duplicado de e-mail.
    /// </summary>
    public Usuario? ObterPorEmail(string email)
    {
        if (string.IsNullOrWhiteSpace(email)) return null;
        return _usuarios.FirstOrDefault(u => u.Email.Equals(email.Trim(), StringComparison.OrdinalIgnoreCase));
    }

    /// <summary>
    /// Atualiza os dados de um usuário existente.
    /// </summary>
    public bool Atualizar(int id, string? nome = null, string? email = null, string? telefone = null, string? documento = null)
    {
        var usuario = ObterPorId(id);
        if (usuario == null) return false;

        if (!string.IsNullOrWhiteSpace(nome)) usuario.Nome = nome.Trim();
        if (!string.IsNullOrWhiteSpace(email)) usuario.Email = email.Trim();
        if (telefone != null) usuario.Telefone = string.IsNullOrWhiteSpace(telefone) ? null : telefone.Trim();
        if (documento != null) usuario.Documento = string.IsNullOrWhiteSpace(documento) ? null : documento.Trim();
        return true;
    }

    /// <summary>
    /// Ativa um usuário (permite empréstimos).
    /// </summary>
    public bool Ativar(int id)
    {
        var usuario = ObterPorId(id);
        if (usuario == null) return false;
        usuario.Ativo = true;
        return true;
    }

    /// <summary>
    /// Desativa um usuário (bloqueia novos empréstimos; empréstimos em aberto podem ser tratados separadamente).
    /// </summary>
    public bool Desativar(int id)
    {
        var usuario = ObterPorId(id);
        if (usuario == null) return false;
        usuario.Ativo = false;
        return true;
    }

    /// <summary>
    /// Remove um usuário do cadastro (exclusão física).
    /// Em produção, poderia ser exclusão lógica (desativar) em vez de remover.
    /// </summary>
    public bool Remover(int id)
    {
        var usuario = ObterPorId(id);
        if (usuario == null) return false;
        _usuarios.Remove(usuario);
        return true;
    }
}
