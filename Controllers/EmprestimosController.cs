using Microsoft.AspNetCore.Mvc;
using NomeDoProjeto.DTOs;
using NomeDoProjeto.Models;
using NomeDoProjeto.Servicos;

namespace NomeDoProjeto.Controllers;

/// <summary>
/// Controller REST para o recurso Empréstimos.
/// Endpoints: listar, obter por ID, registrar empréstimo (POST), devolver (PUT).
/// Rota base: /api/Emprestimos
/// </summary>
[ApiController]
[Route("api/[controller]")]
public class EmprestimosController : ControllerBase
{
    private readonly ServicoEmprestimos _servicoEmprestimos;

    public EmprestimosController(ServicoEmprestimos servicoEmprestimos)
    {
        _servicoEmprestimos = servicoEmprestimos;
    }

    /// <summary>
    /// GET /api/emprestimos — Lista todos os empréstimos (histórico completo).
    /// Query opcional: ?emAberto=true para listar só os em aberto.
    /// </summary>
    [HttpGet]
    [ProducesResponseType(typeof(IEnumerable<EmprestimoDto>), StatusCodes.Status200OK)]
    public ActionResult<IEnumerable<EmprestimoDto>> GetEmprestimos([FromQuery] bool emAberto = false)
    {
        var lista = emAberto
            ? _servicoEmprestimos.ListarEmAberto()
            : _servicoEmprestimos.ListarTodos();
        return Ok(lista.Select(ParaDto));
    }

    /// <summary>
    /// GET /api/emprestimos/em-aberto — Lista apenas empréstimos em aberto (livro ainda não devolvido).
    /// </summary>
    [HttpGet("em-aberto")]
    [ProducesResponseType(typeof(IEnumerable<EmprestimoDto>), StatusCodes.Status200OK)]
    public ActionResult<IEnumerable<EmprestimoDto>> GetEmAberto()
    {
        var lista = _servicoEmprestimos.ListarEmAberto();
        return Ok(lista.Select(ParaDto));
    }

    /// <summary>
    /// GET /api/emprestimos/{id} — Obtém um empréstimo pelo ID. 404 se não existir.
    /// </summary>
    [HttpGet("{id:int}")]
    [ProducesResponseType(typeof(EmprestimoDto), StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public ActionResult<EmprestimoDto> GetEmprestimo(int id)
    {
        var emprestimo = _servicoEmprestimos.ObterPorId(id);
        if (emprestimo == null)
            return NotFound();
        return Ok(ParaDto(emprestimo));
    }

    /// <summary>
    /// POST /api/emprestimos — Registra um novo empréstimo (livro sai para o usuário).
    /// Body: { "livroId": 1, "usuarioId": 2 }
    /// Status: 201 Created; 400 Bad Request se livro/usuário inválido ou livro indisponível.
    /// </summary>
    [HttpPost]
    [ProducesResponseType(typeof(EmprestimoDto), StatusCodes.Status201Created)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    public ActionResult<EmprestimoDto> PostEmprestimo([FromBody] RegistrarEmprestimoRequest request)
    {
        if (request == null)
            return BadRequest("Corpo da requisição inválido. Envie livroId e usuarioId.");

        var emprestimo = _servicoEmprestimos.RegistrarEmprestimo(request.LivroId, request.UsuarioId);

        if (emprestimo == null)
        {
            // Poderia detalhar o motivo (livro não encontrado, já emprestado, usuário inativo, etc.)
            return BadRequest(
                "Não foi possível registrar o empréstimo. Verifique se o livro existe, está disponível e se o usuário existe e está ativo.");
        }

        var dto = ParaDto(emprestimo);
        return CreatedAtAction(nameof(GetEmprestimo), new { id = emprestimo.Id }, dto);
    }

    /// <summary>
    /// PUT /api/emprestimos/devolver/{id} — Registra a devolução do livro (finaliza o empréstimo).
    /// Status: 200 OK com o empréstimo atualizado; 404 se empréstimo não existir ou já devolvido.
    /// </summary>
    [HttpPut("devolver/{id:int}")]
    [ProducesResponseType(typeof(EmprestimoDto), StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public ActionResult<EmprestimoDto> Devolver(int id)
    {
        var emprestimo = _servicoEmprestimos.ObterPorId(id);
        if (emprestimo == null)
            return NotFound();

        if (emprestimo.Devolvido)
            return BadRequest("Este empréstimo já foi devolvido.");

        var ok = _servicoEmprestimos.RegistrarDevolucao(id);
        if (!ok)
            return NotFound();

        var atualizado = _servicoEmprestimos.ObterPorId(id)!;
        return Ok(ParaDto(atualizado));
    }

    /// <summary>
    /// PUT /api/emprestimos/devolver/livro/{livroId} — Devolve pelo ID do livro (útil quando só se tem o livro em mãos).
    /// Finaliza o primeiro empréstimo em aberto desse livro.
    /// </summary>
    [HttpPut("devolver/livro/{livroId:int}")]
    [ProducesResponseType(typeof(EmprestimoDto), StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public ActionResult<EmprestimoDto> DevolverPorLivro(int livroId)
    {
        var devolvido = _servicoEmprestimos.RegistrarDevolucaoPorLivro(livroId);
        if (devolvido == null)
            return NotFound("Nenhum empréstimo em aberto para este livro.");
        return Ok(ParaDto(devolvido));
    }

    private static EmprestimoDto ParaDto(Emprestimo e) => new()
    {
        Id = e.Id,
        LivroId = e.LivroId,
        UsuarioId = e.UsuarioId,
        DataEmprestimo = e.DataEmprestimo,
        DataPrevistaDevolucao = e.DataPrevistaDevolucao,
        DataDevolucao = e.DataDevolucao,
        Devolvido = e.Devolvido
    };
}
