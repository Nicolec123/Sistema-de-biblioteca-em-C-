# Sistema de Biblioteca — API REST

Backend em **ASP.NET Core Web API** para controle de Livros, Usuários e Empréstimos.

## Arquitetura

```
Frontend (HTML / React / Angular)
          ↓ HTTP
C# Web API (Controllers)
          ↓
Regras de Negócio (Servicos)
```

## Como rodar

```bash
cd NomeDoProjeto
dotnet run
```

A API sobe em **http://localhost:5000**. Na primeira execução são cadastrados livros e usuários de exemplo.

## Endpoints (REST)

### Livros — base: `GET/POST /api/livros`

| Método | URL | Descrição | Status HTTP |
|--------|-----|-----------|-------------|
| GET | `/api/livros` | Lista todos os livros | 200 OK |
| GET | `/api/livros/disponiveis` | Lista livros disponíveis para empréstimo | 200 OK |
| GET | `/api/livros/{id}` | Obtém um livro por ID | 200 OK / 404 Not Found |
| POST | `/api/livros` | Cria um novo livro | 201 Created / 400 Bad Request |
| PUT | `/api/livros/{id}` | Atualiza um livro | 200 OK / 404 / 400 |
| DELETE | `/api/livros/{id}` | Remove um livro (apenas se disponível) | 204 No Content / 404 / 400 |

**Exemplo POST /api/livros:**
```json
{
  "titulo": "Dom Quixote",
  "autor": "Miguel de Cervantes",
  "isbn": null,
  "anoPublicacao": 1605,
  "editora": "Editora XYZ"
}
```

### Usuários — base: `GET/POST /api/usuarios`

| Método | URL | Descrição | Status HTTP |
|--------|-----|-----------|-------------|
| GET | `/api/usuarios` | Lista todos os usuários | 200 OK |
| GET | `/api/usuarios/ativos` | Lista usuários ativos | 200 OK |
| GET | `/api/usuarios/{id}` | Obtém usuário por ID | 200 OK / 404 |
| POST | `/api/usuarios` | Cria novo usuário | 201 Created / 400 |
| PUT | `/api/usuarios/{id}` | Atualiza usuário | 200 OK / 404 / 400 |
| DELETE | `/api/usuarios/{id}` | Remove usuário | 204 No Content / 404 |

### Empréstimos — base: `GET/POST /api/emprestimos`

| Método | URL | Descrição | Status HTTP |
|--------|-----|-----------|-------------|
| GET | `/api/emprestimos` | Lista todos os empréstimos | 200 OK |
| GET | `/api/emprestimos?emAberto=true` | Lista só empréstimos em aberto | 200 OK |
| GET | `/api/emprestimos/em-aberto` | Lista empréstimos em aberto | 200 OK |
| GET | `/api/emprestimos/{id}` | Obtém empréstimo por ID | 200 OK / 404 |
| **POST** | **`/api/emprestimos`** | **Registra novo empréstimo** | **201 Created / 400** |
| **PUT** | **`/api/emprestimos/devolver/{id}`** | **Registra devolução** | **200 OK / 404 / 400** |
| PUT | `/api/emprestimos/devolver/livro/{livroId}` | Devolve pelo ID do livro | 200 OK / 404 |

**Exemplo POST /api/emprestimos:**
```json
{
  "livroId": 1,
  "usuarioId": 1
}
```

## Conceitos usados

- **REST**: recursos (livros, usuarios, emprestimos), verbos HTTP (GET, POST, PUT, DELETE), URLs semânticas.
- **Controllers**: `LivrosController`, `UsuariosController`, `EmprestimosController` mapeiam rotas e chamam os serviços.
- **DTOs**: objetos de request/response (ex.: `CriarLivroRequest`, `LivroDto`) separados das entidades de domínio.
- **Status HTTP**: 200 OK, 201 Created, 204 No Content, 400 Bad Request, 404 Not Found.

## Swagger (opcional)

Para documentação e testes interativos, adicione o pacote Swashbuckle:

```bash
dotnet add package Swashbuckle.AspNetCore
```

Em `Program.cs`, adicione `AddSwaggerGen()` e `UseSwagger()` / `UseSwaggerUI()` conforme a documentação do pacote.
