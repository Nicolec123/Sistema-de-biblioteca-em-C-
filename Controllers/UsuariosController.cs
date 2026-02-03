using Microsoft.AspNetCore.Mvc;
using NomeDoProjeto.DTOs;
using NomeDoProjeto.Models;
using NomeDoProjeto.Servicos;

namespace NomeDoProjeto.Controllers;

/// <summary>
/// Controller REST para o recurso Usuários (leitores da biblioteca).
/// Rota base: /api/Usuarios
/// </summary>
[ApiController]
[Route("api/[controller]")]
public class UsuariosController : ControllerBase
{
    private readonly ServicoUsuarios _servicoUsuarios;

    public UsuariosController(ServicoUsuarios servicoUsuarios)
    {
        _servicoUsuarios = servicoUsuarios;
    }

    /// <summary>GET /api/usuarios — Lista todos os usuários.</summary>
    [HttpGet]
    [ProducesResponseType(typeof(IEnumerable<UsuarioDto>), StatusCodes.Status200OK)]
    public ActionResult<IEnumerable<UsuarioDto>> GetUsuarios()
    {
        var usuarios = _servicoUsuarios.ListarTodos();
        return Ok(usuarios.Select(ParaDto));
    }

    /// <summary>GET /api/usuarios/ativos — Lista apenas usuários ativos.</summary>
    [HttpGet("ativos")]
    [ProducesResponseType(typeof(IEnumerable<UsuarioDto>), StatusCodes.Status200OK)]
    public ActionResult<IEnumerable<UsuarioDto>> GetAtivos()
    {
        var usuarios = _servicoUsuarios.ListarAtivos();
        return Ok(usuarios.Select(ParaDto));
    }

    /// <summary>GET /api/usuarios/{id} — Obtém usuário por ID. 404 se não existir.</summary>
    [HttpGet("{id:int}")]
    [ProducesResponseType(typeof(UsuarioDto), StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public ActionResult<UsuarioDto> GetUsuario(int id)
    {
        var usuario = _servicoUsuarios.ObterPorId(id);
        if (usuario == null)
            return NotFound();
        return Ok(ParaDto(usuario));
    }

    /// <summary>POST /api/usuarios — Cria novo usuário. 201 Created ou 400 Bad Request.</summary>
    [HttpPost]
    [ProducesResponseType(typeof(UsuarioDto), StatusCodes.Status201Created)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    public ActionResult<UsuarioDto> PostUsuario([FromBody] CriarUsuarioRequest request)
    {
        if (request == null)
            return BadRequest("Corpo da requisição inválido.");

        try
        {
            var usuario = _servicoUsuarios.Cadastrar(
                request.Nome,
                request.Email,
                request.Telefone,
                request.Documento);

            var dto = ParaDto(usuario);
            return CreatedAtAction(nameof(GetUsuario), new { id = usuario.Id }, dto);
        }
        catch (ArgumentException ex)
        {
            return BadRequest(ex.Message);
        }
    }

    /// <summary>PUT /api/usuarios/{id} — Atualiza usuário. 200 OK ou 404.</summary>
    [HttpPut("{id:int}")]
    [ProducesResponseType(typeof(UsuarioDto), StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    public ActionResult<UsuarioDto> PutUsuario(int id, [FromBody] AtualizarUsuarioRequest request)
    {
        if (request == null)
            return BadRequest("Corpo da requisição inválido.");

        if (_servicoUsuarios.ObterPorId(id) == null)
            return NotFound();

        var ok = _servicoUsuarios.Atualizar(
            id,
            request.Nome,
            request.Email,
            request.Telefone,
            request.Documento);

        if (!ok)
            return BadRequest("Não foi possível atualizar.");

        var atualizado = _servicoUsuarios.ObterPorId(id)!;
        return Ok(ParaDto(atualizado));
    }

    /// <summary>DELETE /api/usuarios/{id} — Remove usuário. 204 No Content ou 404.</summary>
    [HttpDelete("{id:int}")]
    [ProducesResponseType(StatusCodes.Status204NoContent)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public IActionResult DeleteUsuario(int id)
    {
        var ok = _servicoUsuarios.Remover(id);
        if (!ok)
            return NotFound();
        return NoContent();
    }

    private static UsuarioDto ParaDto(Usuario usuario) => new()
    {
        Id = usuario.Id,
        Nome = usuario.Nome,
        Email = usuario.Email,
        Telefone = usuario.Telefone,
        Documento = usuario.Documento,
        DataCadastro = usuario.DataCadastro,
        Ativo = usuario.Ativo
    };
}
