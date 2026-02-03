import type {
  Livro,
  CriarLivroRequest,
  AtualizarLivroRequest,
  Usuario,
  CriarUsuarioRequest,
  AtualizarUsuarioRequest,
  Emprestimo,
  RegistrarEmprestimoRequest,
  LoginRequest,
  LoginResponse,
  Multa,
} from '../types/api'
import { api } from './client'

export const livrosApi = {
  listar: () => api.get<Livro[]>('/api/livros'),
  listarDisponiveis: () => api.get<Livro[]>('/api/livros/disponiveis'),
  obter: (id: number) => api.get<Livro>(`/api/livros/${id}`),
  criar: (body: CriarLivroRequest) => api.post<Livro>('/api/livros', body),
  atualizar: (id: number, body: AtualizarLivroRequest) =>
    api.put<Livro>(`/api/livros/${id}`, body),
  remover: (id: number) => api.delete(`/api/livros/${id}`),
}

export const usuariosApi = {
  listar: () => api.get<Usuario[]>('/api/usuarios'),
  listarAtivos: () => api.get<Usuario[]>('/api/usuarios/ativos'),
  obter: (id: number) => api.get<Usuario>(`/api/usuarios/${id}`),
  criar: (body: CriarUsuarioRequest) => api.post<Usuario>('/api/usuarios', body),
  atualizar: (id: number, body: AtualizarUsuarioRequest) =>
    api.put<Usuario>(`/api/usuarios/${id}`, body),
  remover: (id: number) => api.delete(`/api/usuarios/${id}`),
}

export const emprestimosApi = {
  listar: () => api.get<Emprestimo[]>('/api/emprestimos'),
  listarEmAberto: () => api.get<Emprestimo[]>('/api/emprestimos/em-aberto'),
  listarHistorico: (usuarioId?: number) =>
    api.get<Emprestimo[]>(
      usuarioId ? `/api/emprestimos/historico?usuarioId=${usuarioId}` : '/api/emprestimos/historico'
    ),
  obter: (id: number) => api.get<Emprestimo>(`/api/emprestimos/${id}`),
  registrar: (body: RegistrarEmprestimoRequest) =>
    api.post<Emprestimo>('/api/emprestimos', body),
  devolver: (id: number) =>
    api.put<Emprestimo>(`/api/emprestimos/devolver/${id}`),
  devolverPorLivro: (livroId: number) =>
    api.put<Emprestimo>(`/api/emprestimos/devolver/livro/${livroId}`),
}

export const authApi = {
  login: (body: LoginRequest) =>
    api.post<LoginResponse>('/api/auth/login', body, false),
}

export const multasApi = {
  listar: (pendentes = false) =>
    api.get<Multa[]>(pendentes ? '/api/multas?pendentes=true' : '/api/multas'),
  marcarComoPago: (id: number) => api.put<Multa>(`/api/multas/${id}/pagar`),
}
