namespace NomeDoProjeto.Models;

/// <summary>
/// Representa um usuário cadastrado na biblioteca (leitor).
/// Usado para controle de empréstimos e identificação.
/// </summary>
public class Usuario
{
    /// <summary>
    /// Identificador único do usuário (chave primária).
    /// </summary>
    public int Id { get; set; }

    /// <summary>
    /// Nome completo do usuário.
    /// </summary>
    public string Nome { get; set; } = string.Empty;

    /// <summary>
    /// E-mail para contato e notificações (ex: lembrete de devolução).
    /// </summary>
    public string Email { get; set; } = string.Empty;

    /// <summary>
    /// Telefone opcional para contato.
    /// </summary>
    public string? Telefone { get; set; }

    /// <summary>
    /// CPF ou documento de identificação (opcional, para bibliotecas que exigem).
    /// </summary>
    public string? Documento { get; set; }

    /// <summary>
    /// Data em que o usuário foi cadastrado no sistema.
    /// </summary>
    public DateTime DataCadastro { get; set; } = DateTime.Now;

    /// <summary>
    /// Indica se o usuário está ativo e pode fazer empréstimos.
    /// Inativo pode ser usado para bloqueios temporários.
    /// </summary>
    public bool Ativo { get; set; } = true;

    /// <summary>
    /// Representação em texto do usuário para listagens.
    /// </summary>
    public override string ToString() =>
        $"[{Id}] {Nome} ({Email})" + (Ativo ? "" : " [INATIVO]");
}
