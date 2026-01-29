namespace NomeDoProjeto.DTOs;

/// <summary>
/// DTO de resposta para Empréstimo na API.
/// Inclui datas e status (devolvido ou em aberto).
/// </summary>
public class EmprestimoDto
{
    public int Id { get; set; }
    public int LivroId { get; set; }
    public int UsuarioId { get; set; }
    public DateTime DataEmprestimo { get; set; }
    public DateTime DataPrevistaDevolucao { get; set; }
    public DateTime? DataDevolucao { get; set; }
    /// <summary>True se o livro já foi devolvido.</summary>
    public bool Devolvido { get; set; }
}

/// <summary>
/// DTO de requisição para registrar um novo empréstimo (POST /emprestimos).
/// O cliente envia o ID do livro e do usuário.
/// </summary>
public class RegistrarEmprestimoRequest
{
    public int LivroId { get; set; }
    public int UsuarioId { get; set; }
}
