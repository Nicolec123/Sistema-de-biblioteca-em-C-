namespace NomeDoProjeto.DTOs;

/// <summary>
/// DTO (Data Transfer Object) de resposta para Livro.
/// Usado na API para expor apenas os campos desejados ao cliente (frontend).
/// Evita expor a entidade de domínio diretamente e permite versionar a API.
/// </summary>
public class LivroDto
{
    public int Id { get; set; }
    public string Titulo { get; set; } = string.Empty;
    public string Autor { get; set; } = string.Empty;
    public string? Isbn { get; set; }
    public int? AnoPublicacao { get; set; }
    public string? Editora { get; set; }
    /// <summary>Indica se o livro está disponível para empréstimo.</summary>
    public bool Disponivel { get; set; }
}

/// <summary>
/// DTO de requisição para criar um novo livro (POST /livros).
/// Campos obrigatórios: Titulo, Autor. Demais opcionais.
/// </summary>
public class CriarLivroRequest
{
    public string Titulo { get; set; } = string.Empty;
    public string Autor { get; set; } = string.Empty;
    public string? Isbn { get; set; }
    public int? AnoPublicacao { get; set; }
    public string? Editora { get; set; }
}

/// <summary>
/// DTO de requisição para atualizar um livro (PUT /livros/{id}).
/// Todos os campos opcionais: só os enviados são atualizados.
/// </summary>
public class AtualizarLivroRequest
{
    public string? Titulo { get; set; }
    public string? Autor { get; set; }
    public string? Isbn { get; set; }
    public int? AnoPublicacao { get; set; }
    public string? Editora { get; set; }
}
