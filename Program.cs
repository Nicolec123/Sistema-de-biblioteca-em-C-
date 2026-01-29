// =============================================================================
// SISTEMA DE BIBLIOTECA — ASP.NET Core Web API
// =============================================================================
// Frontend (HTML / React / Angular)  →  HTTP  →  C# Web API (Controllers)
//                                                      ↓
//                                              Regras de Negócio (Servicos)
//
// Conceitos: REST | Controllers | DTOs | Status HTTP
// =============================================================================

using NomeDoProjeto.Servicos;

var builder = WebApplication.CreateBuilder(args);

// -----------------------------------------------------------------------------
// Registro dos serviços no container de injeção de dependência (DI)
// -----------------------------------------------------------------------------
// Os Controllers recebem ServicoLivros, ServicoUsuarios e ServicoEmprestimos
// via construtor (injeção de dependência). Aqui registramos as implementações.
builder.Services.AddSingleton<ServicoLivros>();
builder.Services.AddSingleton<ServicoUsuarios>();
// ServicoEmprestimos depende de ServicoLivros e ServicoUsuarios; o container resolve automaticamente.
builder.Services.AddSingleton<ServicoEmprestimos>(sp =>
{
    var livros = sp.GetRequiredService<ServicoLivros>();
    var usuarios = sp.GetRequiredService<ServicoUsuarios>();
    return new ServicoEmprestimos(livros, usuarios);
});

// Adiciona os Controllers da API (LivrosController, UsuariosController, EmprestimosController).
builder.Services.AddControllers();

// Documentação da API: para Swagger UI, adicione o pacote Swashbuckle.AspNetCore
// e use AddSwaggerGen() + app.UseSwagger() + app.UseSwaggerUI().
builder.Services.AddEndpointsApiExplorer();

// CORS: permite que um frontend em outro domínio/porta chame esta API.
// Em produção, substitua "*" por origens específicas (ex: https://meusite.com).
builder.Services.AddCors(options =>
{
    options.AddDefaultPolicy(policy =>
    {
        policy.AllowAnyOrigin()
              .AllowAnyMethod()
              .AllowAnyHeader();
    });
});

var app = builder.Build();

// -----------------------------------------------------------------------------
// Pipeline HTTP (middleware)
// -----------------------------------------------------------------------------
// Swagger (opcional): adicione Swashbuckle.AspNetCore e descomente:
// app.UseSwagger(); app.UseSwaggerUI(c => c.SwaggerEndpoint("/swagger/v1/swagger.json", "Biblioteca API"));

app.UseCors();
app.MapControllers();

// Rota na raiz: ao abrir http://localhost:5000 no navegador, exibe mensagem em vez de 404.
app.MapGet("/", () => Results.Ok(new
{
    mensagem = "Sistema de Biblioteca — API REST",
    endpoints = new[] { "/api/livros", "/api/usuarios", "/api/emprestimos" }
}));

// Dados iniciais (seed): cadastra livros e usuários de exemplo na primeira execução.
using (var scope = app.Services.CreateScope())
{
    var servicoLivros = scope.ServiceProvider.GetRequiredService<ServicoLivros>();
    var servicoUsuarios = scope.ServiceProvider.GetRequiredService<ServicoUsuarios>();
    CadastrarDadosExemplo(servicoLivros, servicoUsuarios);
}

app.Run();

// -----------------------------------------------------------------------------
// Seed: cadastra livros e usuários de exemplo para testar a API
// -----------------------------------------------------------------------------
static void CadastrarDadosExemplo(ServicoLivros servicoLivros, ServicoUsuarios servicoUsuarios)
{
    if (servicoLivros.ListarTodos().Count > 0) return;

    servicoLivros.Cadastrar("Dom Quixote", "Miguel de Cervantes", null, 1605, "Editora XYZ");
    servicoLivros.Cadastrar("1984", "George Orwell", "978-85-12345-00-1", 1949, "Companhia das Letras");
    servicoLivros.Cadastrar("O Pequeno Príncipe", "Antoine de Saint-Exupéry", null, 1943, "Agir");
    servicoLivros.Cadastrar("C# Guia do Programador", "Paulo Silveira", null, 2022, "Casa do Código");

    servicoUsuarios.Cadastrar("Maria Silva", "maria@email.com", "11999990001", "111.222.333-44");
    servicoUsuarios.Cadastrar("João Santos", "joao@email.com", "11999990002", null);
    servicoUsuarios.Cadastrar("Ana Costa", "ana@email.com");
}
