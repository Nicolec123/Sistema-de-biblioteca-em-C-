namespace NomeDoProjeto.Models;

/// <summary>
/// Representa um livro no sistema da biblioteca.
/// Contém os dados básicos de identificação e controle do exemplar.
/// </summary>
public class Livro
{
    /// <summary>
    /// Identificador único do livro (chave primária).
    /// Gerado automaticamente ao cadastrar.
    /// </summary>
    public int Id { get; set; }

    /// <summary>
    /// Título do livro conforme a capa/publicação.
    /// </summary>
    public string Titulo { get; set; } = string.Empty;

    /// <summary>
    /// Nome do(s) autor(es). Pode ser "Autor1; Autor2" para múltiplos.
    /// </summary>
    public string Autor { get; set; } = string.Empty;

    /// <summary>
    /// ISBN (International Standard Book Number) quando disponível.
    /// Facilita busca e padronização internacional.
    /// </summary>
    public string? Isbn { get; set; }

    /// <summary>
    /// Ano de publicação (ex: 2020).
    /// </summary>
    public int? AnoPublicacao { get; set; }

    /// <summary>
    /// Editora responsável pela edição do livro.
    /// </summary>
    public string? Editora { get; set; }

    /// <summary>
    /// Indica se o livro está disponível para empréstimo.
    /// false = já emprestado ou indisponível.
    /// </summary>
    public bool Disponivel { get; set; } = true;

    /// <summary>
    /// Retorna uma representação em texto do livro para exibição em listas e logs.
    /// </summary>
    public override string ToString() =>
        $"[{Id}] {Titulo} - {Autor}" + (Disponivel ? " (disponível)" : " (emprestado)");
}
