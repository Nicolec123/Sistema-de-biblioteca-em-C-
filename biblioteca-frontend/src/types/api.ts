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
  tituloLivro?: string | null
  nomeUsuario?: string | null
  dataEmprestimo: string
  dataPrevistaDevolucao: string
  dataDevolucao: string | null
  devolvido: boolean
}

export interface RegistrarEmprestimoRequest {
  livroId: number
  usuarioId: number
}

// Auth
export interface Conta {
  id: number
  login: string
  nomeExibicao: string
  papel: 'Admin' | 'User'
  ativo: boolean
}

export interface LoginRequest {
  login: string
  senha: string
}

export interface LoginResponse {
  token: string
  conta: Conta
}

// Multas
export interface Multa {
  id: number
  emprestimoId: number
  usuarioId: number
  nomeUsuario: string | null
  diasAtraso: number
  valor: number
  dataGeracao: string
  pago: boolean
  dataPagamento: string | null
}
