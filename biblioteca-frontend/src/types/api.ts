// Tipos alinhados aos DTOs da API (camelCase no JSON)

export interface Livro {
  id: number
  titulo: string
  autor: string
  isbn: string | null
  anoPublicacao: number | null
  editora: string | null
  disponivel: boolean
}

export interface CriarLivroRequest {
  titulo: string
  autor: string
  isbn?: string | null
  anoPublicacao?: number | null
  editora?: string | null
}

export interface AtualizarLivroRequest {
  titulo?: string
  autor?: string
  isbn?: string | null
  anoPublicacao?: number | null
  editora?: string | null
}

export interface Usuario {
  id: number
  nome: string
  email: string
  telefone: string | null
  documento: string | null
  dataCadastro: string
  ativo: boolean
}

export interface CriarUsuarioRequest {
  nome: string
  email: string
  telefone?: string | null
  documento?: string | null
}

export interface AtualizarUsuarioRequest {
  nome?: string
  email?: string
  telefone?: string | null
  documento?: string | null
}

export interface Emprestimo {
  id: number
  livroId: number
  usuarioId: number
  dataEmprestimo: string
  dataPrevistaDevolucao: string
  dataDevolucao: string | null
  devolvido: boolean
}

export interface RegistrarEmprestimoRequest {
  livroId: number
  usuarioId: number
}
