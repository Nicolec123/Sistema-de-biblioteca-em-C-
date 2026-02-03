using Microsoft.AspNetCore.Mvc;
using NomeDoProjeto.DTOs;
using NomeDoProjeto.Models;
using NomeDoProjeto.Servicos;

namespace NomeDoProjeto.Controllers;

/// <summary>
/// Controller REST para o recurso Livros.
/// Base URL: /api/livros (o prefixo "api" é opcional; configurado no Program.cs).
/// Convenções REST: GET = listar/obter, POST = criar, PUT = atualizar, DELETE = remover.
/// </summary>
[ApiController]
[Route("api/[controller]")] // [controller] = "Livros" → rota base: /api/Livros
public class LivrosController : ControllerBase
{
    private readonly ServicoLivros _servicoLivros;

    public LivrosController(ServicoLivros servicoLivros)
    {
        _servicoLivros = servicoLivros;
    }

    /// <summary>
    /// GET /api/livros — Lista todos os livros.
    /// Status: 200 OK (sempre retorna lista; vazia se não houver livros).
    /// </summary>
    [HttpGet]
    [ProducesResponseType(typeof(IEnumerable<LivroDto>), StatusCodes.Status200OK)]
    public ActionResult<IEnumerable<LivroDto>> GetLivros()
    {
        var livros = _servicoLivros.ListarTodos();
        return Ok(livros.Select(ParaDto));
    }

    /// <summary>
    /// GET /api/livros/disponiveis — Lista apenas livros disponíveis para empréstimo.
    /// Útil para o frontend exibir só o que pode ser emprestado.
    /// </summary>
    [HttpGet("disponiveis")]
    [ProducesResponseType(typeof(IEnumerable<LivroDto>), StatusCodes.Status200OK)]
    public ActionResult<IEnumerable<LivroDto>> GetDisponiveis()
    {
        var livros = _servicoLivros.ListarDisponiveis();
        return Ok(livros.Select(ParaDto));
    }

    /// <summary>
    /// GET /api/livros/{id} — Obtém um livro pelo ID.
    /// Status: 200 OK se encontrado; 404 Not Found se não existir.
    /// </summary>
    [HttpGet("{id:int}")]
    [ProducesResponseType(typeof(LivroDto), StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public ActionResult<LivroDto> GetLivro(int id)
    {
        var livro = _servicoLivros.ObterPorId(id);
        if (livro == null)
            return NotFound(); // 404 — recurso não encontrado
        return Ok(ParaDto(livro));
    }

    /// <summary>
    /// POST /api/livros — Cria um novo livro.
    /// Corpo da requisição: CriarLivroRequest (JSON).
    /// Status: 201 Created + cabeçalho Location; 400 Bad Request se dados inválidos.
    /// </summary>
    [HttpPost]
    [ProducesResponseType(typeof(LivroDto), StatusCodes.Status201Created)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    public ActionResult<LivroDto> PostLivro([FromBody] CriarLivroRequest request)
    {
        if (request == null)
            return BadRequest("Corpo da requisição inválido.");

        try
        {
            var livro = _servicoLivros.Cadastrar(
                request.Titulo,
                request.Autor,
                request.Isbn,
                request.AnoPublicacao,
                request.Editora);

            var dto = ParaDto(livro);
            // 201 Created: indica recurso criado; Location aponta para o novo recurso (REST).
            return CreatedAtAction(nameof(GetLivro), new { id = livro.Id }, dto);
        }
        catch (ArgumentException ex)
        {
            return BadRequest(ex.Message); // 400 — validação de negócio
        }
    }

    /// <summary>
    /// PUT /api/livros/{id} — Atualiza um livro existente.
    /// Campos não enviados no body não são alterados.
    /// Status: 200 OK; 404 se livro não existir; 400 se dados inválidos.
    /// </summary>
    [HttpPut("{id:int}")]
    [ProducesResponseType(typeof(LivroDto), StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    public ActionResult<LivroDto> PutLivro(int id, [FromBody] AtualizarLivroRequest request)
    {
        if (request == null)
            return BadRequest("Corpo da requisição inválido.");

        var existe = _servicoLivros.ObterPorId(id);
        if (existe == null)
            return NotFound();

        var ok = _servicoLivros.Atualizar(
            id,
            request.Titulo,
            request.Autor,
            request.Isbn,
            request.AnoPublicacao,
            request.Editora);

        if (!ok)
            return BadRequest("Não foi possível atualizar.");

        var atualizado = _servicoLivros.ObterPorId(id)!;
        return Ok(ParaDto(atualizado));
    }

    /// <summary>
    /// DELETE /api/livros/{id} — Remove um livro (apenas se estiver disponível).
    /// Status: 204 No Content (sucesso sem corpo); 404 ou 400 se não puder remover.
    /// </summary>
    [HttpDelete("{id:int}")]
    [ProducesResponseType(StatusCodes.Status204NoContent)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    public IActionResult DeleteLivro(int id)
    {
        var ok = _servicoLivros.Remover(id);
        if (!ok)
        {
            var livro = _servicoLivros.ObterPorId(id);
            if (livro == null)
                return NotFound();
            return BadRequest("Livro está emprestado e não pode ser removido.");
        }
        return NoContent(); // 204 — sucesso, sem corpo na resposta
    }

    /// <summary>
    /// Mapeia a entidade Livro para o DTO de resposta (evita expor a entidade diretamente).
    /// </summary>
    private static LivroDto ParaDto(Livro livro) => new()
    {
        Id = livro.Id,
        Titulo = livro.Titulo,
        Autor = livro.Autor,
        Isbn = livro.Isbn,
        AnoPublicacao = livro.AnoPublicacao,
        Editora = livro.Editora,
        Disponivel = livro.Disponivel
    };
}
