# Biblioteca — Frontend React

Frontend em **React + TypeScript + Vite** que consome a API REST do sistema de biblioteca (backend ASP.NET Core).

## Pré-requisitos

- Node.js 18+
- API da biblioteca rodando em `http://localhost:5000` (projeto `NomeDoProjeto`)

## Como rodar

1. **Suba a API** (em outro terminal):

   ```bash
   cd NomeDoProjeto
   dotnet run
   ```

2. **Instale as dependências e inicie o frontend**:

   ```bash
   cd biblioteca-frontend
   npm install
   npm run dev
   ```

3. Acesse **http://localhost:3000** no navegador.

### Tela branca ou erro "Failed to load /src/main.tsx"?

Se a pasta estiver em um caminho com **#** (ex.: `C#-aulas-rascunho`), o Vite falha ao resolver os arquivos. Use uma destas opções:

**Opção A — Script que copia e roda (recomendado no Windows)**  
Na pasta `biblioteca-frontend`, dê dois cliques em **`dev-sem-hash.bat`** ou no terminal execute:

```bash
.\dev-sem-hash.bat
```

O script **copia** o projeto para `C:\dev\biblioteca-frontend` (caminho sem #), instala as dependências se precisar e roda o Vite lá. Você continua editando os arquivos na pasta original; cada vez que rodar o script, as alterações são sincronizadas para `C:\dev` e o app sobe.

**Opção B — Copiar a pasta manualmente**  
Copie a pasta `biblioteca-frontend` inteira para um caminho **sem #** (ex.: `C:\dev\biblioteca-frontend`). Nessa nova pasta, rode `npm install` e `npm run dev`.

O Vite está configurado com proxy: requisições para `/api` são encaminhadas para `http://localhost:5000`, então não é necessário configurar CORS manualmente para desenvolvimento.

## Funcionalidades

- **Livros**: listar, criar, editar e remover livros (remover só se disponível).
- **Usuários**: listar, criar, editar e remover usuários.
- **Empréstimos**: listar em aberto ou todos, registrar novo empréstimo e registrar devolução.

## Estrutura

- `src/api/` — cliente HTTP e funções que chamam a API.
- `src/types/api.ts` — tipos TypeScript alinhados aos DTOs da API.
- `src/pages/` — páginas Livros, Usuários, Empréstimos e Home.
- `src/components/Layout.tsx` — layout com navegação.

## Build para produção

```bash
npm run build
```

Os arquivos gerados ficam em `dist/`. Para servir localmente:

```bash
npm run preview
```

Em produção, configure o servidor para fazer proxy de `/api` para a URL da sua API ou altere `src/api/client.ts` para usar a URL base da API.
