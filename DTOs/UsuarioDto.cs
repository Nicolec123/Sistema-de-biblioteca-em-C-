namespace NomeDoProjeto.DTOs;

/// <summary>
/// DTO de resposta para Usuário na API.
/// </summary>
public class UsuarioDto
{
    public int Id { get; set; }
    public string Nome { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string? Telefone { get; set; }
    public string? Documento { get; set; }
    public DateTime DataCadastro { get; set; }
    public bool Ativo { get; set; }
}

/// <summary>
/// DTO de requisição para criar usuário (POST /usuarios).
/// </summary>
public class CriarUsuarioRequest
{
    public string Nome { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string? Telefone { get; set; }
    public string? Documento { get; set; }
}

/// <summary>
/// DTO de requisição para atualizar usuário (PUT /usuarios/{id}).
/// </summary>
public class AtualizarUsuarioRequest
{
    public string? Nome { get; set; }
    public string? Email { get; set; }
    public string? Telefone { get; set; }
    public string? Documento { get; set; }
}
