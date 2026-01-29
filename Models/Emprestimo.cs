namespace NomeDoProjeto.Models;

/// <summary>
/// Representa um empréstimo de livro para um usuário.
/// Registra datas de retirada, devolução prevista e efetiva.
/// </summary>
public class Emprestimo
{
    /// <summary>
    /// Identificador único do empréstimo.
    /// </summary>
    public int Id { get; set; }

    /// <summary>
    /// ID do livro emprestado (referência ao cadastro de livros).
    /// </summary>
    public int LivroId { get; set; }

    /// <summary>
    /// ID do usuário que realizou o empréstimo.
    /// </summary>
    public int UsuarioId { get; set; }

    /// <summary>
    /// Data e hora em que o livro foi retirado.
    /// </summary>
    public DateTime DataEmprestimo { get; set; } = DateTime.Now;

    /// <summary>
    /// Data prevista para devolução (ex: 7 ou 14 dias após o empréstimo).
    /// </summary>
    public DateTime DataPrevistaDevolucao { get; set; }

    /// <summary>
    /// Data em que o livro foi efetivamente devolvido.
    /// null = empréstimo ainda em aberto.
    /// </summary>
    public DateTime? DataDevolucao { get; set; }

    /// <summary>
    /// Indica se o empréstimo foi finalizado (livro devolvido).
    /// </summary>
    public bool Devolvido => DataDevolucao.HasValue;

    /// <summary>
    /// Representação em texto do empréstimo para listagens.
    /// </summary>
    public override string ToString()
    {
        var status = Devolvido ? "devolvido" : "em aberto";
        return $"[{Id}] Livro #{LivroId} → Usuário #{UsuarioId} | {DataEmprestimo:dd/MM/yyyy} - {status}";
    }
}
