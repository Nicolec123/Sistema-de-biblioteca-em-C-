# Como testar a API no Insomnia

**Base URL:** `http://localhost:5000`

Antes de testar: rode a API com `dotnet run` na pasta `NomeDoProjeto`.

---

## 1. Configuração no Insomnia

1. Crie uma **Environment** (ou use a base):
   - Variável `baseUrl` = `http://localhost:5000`
2. Nas requisições, use `{{ baseUrl }}/api/...` ou digite direto `http://localhost:5000/api/...`.

---

## 2. Rotas que **não** precisam de corpo (GET, DELETE)

| Método | URL | Descrição |
|--------|-----|-----------|
| GET | `http://localhost:5000/` | Mensagem de boas-vindas |
| GET | `http://localhost:5000/api/livros` | Listar todos os livros |
| GET | `http://localhost:5000/api/livros/disponiveis` | Livros disponíveis |
| GET | `http://localhost:5000/api/livros/1` | Livro por ID (troque 1 pelo ID) |
| GET | `http://localhost:5000/api/usuarios` | Listar todos os usuários |
| GET | `http://localhost:5000/api/usuarios/ativos` | Usuários ativos |
| GET | `http://localhost:5000/api/usuarios/1` | Usuário por ID |
| GET | `http://localhost:5000/api/emprestimos` | Listar empréstimos |
| GET | `http://localhost:5000/api/emprestimos/em-aberto` | Empréstimos em aberto |
| GET | `http://localhost:5000/api/emprestimos/1` | Empréstimo por ID |
| DELETE | `http://localhost:5000/api/livros/1` | Remover livro (só se disponível) |
| DELETE | `http://localhost:5000/api/usuarios/1` | Remover usuário |

Para **GET** e **DELETE**: método correto, URL e **Body** vazio (ou sem aba Body).

---

## 3. Exemplos de JSON (Body) para POST e PUT

Use **Body** → **JSON** e o header:
`Content-Type: application/json`

---

### Livros

**POST** `http://localhost:5000/api/livros` — Criar livro

```json
{
  "titulo": "Dom Quixote",
  "autor": "Miguel de Cervantes",
  "isbn": null,
  "anoPublicacao": 1605,
  "editora": "Editora XYZ"
}
```

Mínimo (só obrigatórios):

```json
{
  "titulo": "C# Guia do Programador",
  "autor": "Paulo Silveira"
}
```

Com ISBN:

```json
{
  "titulo": "1984",
  "autor": "George Orwell",
  "isbn": "978-85-12345-00-1",
  "anoPublicacao": 1949,
  "editora": "Companhia das Letras"
}
```

---

**PUT** `http://localhost:5000/api/livros/1` — Atualizar livro (troque `1` pelo ID)

Só alguns campos (o resto não muda):

```json
{
  "titulo": "Dom Quixote de La Mancha",
  "editora": "Nova Editora"
}
```

Outro exemplo:

```json
{
  "anoPublicacao": 1606,
  "isbn": "978-85-12345-67-8"
}
```

---

### Usuários

**POST** `http://localhost:5000/api/usuarios` — Criar usuário

```json
{
  "nome": "Maria Silva",
  "email": "maria@email.com",
  "telefone": "11999990001",
  "documento": "111.222.333-44"
}
```

Mínimo:

```json
{
  "nome": "Ana Costa",
  "email": "ana@email.com"
}
```

Outro exemplo completo:

```json
{
  "nome": "João Santos",
  "email": "joao@email.com",
  "telefone": "11999990002",
  "documento": null
}
```

---

**PUT** `http://localhost:5000/api/usuarios/1` — Atualizar usuário

```json
{
  "nome": "Maria Silva Santos",
  "telefone": "11988887777"
}
```

---

### Empréstimos

**POST** `http://localhost:5000/api/emprestimos` — Registrar empréstimo

Use IDs que existam (por exemplo, dos livros e usuários listados em GET).

```json
{
  "livroId": 1,
  "usuarioId": 1
}
```

Outros exemplos:

```json
{
  "livroId": 2,
  "usuarioId": 2
}
```

```json
{
  "livroId": 3,
  "usuarioId": 1
}
```

---

**PUT** `http://localhost:5000/api/emprestimos/devolver/1` — Devolver por ID do empréstimo (troque `1` pelo ID do empréstimo)

Não envia corpo; pode deixar body vazio ou `{}`.

---

**PUT** `http://localhost:5000/api/emprestimos/devolver/livro/1` — Devolver pelo ID do livro (troque `1` pelo ID do livro)

Sem corpo.

---

## 4. Resumo rápido — pontos de JSON por rota

| Rota | Método | Exemplo de JSON no body |
|------|--------|-------------------------|
| `/api/livros` | POST | `{"titulo":"1984","autor":"George Orwell","isbn":"978-85-12345-00-1","anoPublicacao":1949,"editora":"Companhia"}` |
| `/api/livros/{id}` | PUT | `{"titulo":"Novo Título","editora":"Nova Editora"}` |
| `/api/usuarios` | POST | `{"nome":"Maria Silva","email":"maria@email.com","telefone":"11999990001","documento":"111.222.333-44"}` |
| `/api/usuarios/{id}` | PUT | `{"nome":"Maria Santos","email":"maria.santos@email.com"}` |
| `/api/emprestimos` | POST | `{"livroId":1,"usuarioId":1}` |
| `/api/emprestimos/devolver/{id}` | PUT | (body vazio) |
| `/api/emprestimos/devolver/livro/{livroId}` | PUT | (body vazio) |

---

## 5. Ordem sugerida para testar

1. **GET** `/` — conferir se a API está no ar.
2. **GET** `/api/livros` e **GET** `/api/usuarios` — ver dados iniciais (seed).
3. **POST** `/api/livros` e **POST** `/api/usuarios` — criar novos (use os JSON acima).
4. **POST** `/api/emprestimos` com `livroId` e `usuarioId` existentes.
5. **GET** `/api/emprestimos/em-aberto` — ver empréstimos abertos.
6. **PUT** `/api/emprestimos/devolver/1` (ou devolver por livro) — registrar devolução.
7. **PUT** em `/api/livros/{id}` e `/api/usuarios/{id}` — testar atualização.
8. **GET** por ID e **DELETE** (livro só pode ser removido se estiver disponível).

Se algo retornar **400**, confira se o JSON está com os nomes em **camelCase** (ex.: `titulo`, `livroId`) e com `Content-Type: application/json`.
