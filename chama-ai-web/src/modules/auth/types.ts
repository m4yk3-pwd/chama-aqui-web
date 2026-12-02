export type PerfilUsuario = 'CLIENTE' | 'PRESTADOR' | 'ADMINISTRADOR'

export type TipoPerfilCadastro = Exclude<PerfilUsuario, 'ADMINISTRADOR'>

export interface LoginRequest {
  email: string
  senha: string
}

export interface CadastroRequest {
  nome: string
  email: string
  senha: string
  telefone: string | null
  tipoPerfil: TipoPerfilCadastro
  aceiteTermos: boolean
}

export interface UsuarioCadastrado {
  id: string
  nome: string
  email: string
  perfil: string
}

export interface UsuarioSessao {
  id: string
  email: string
  perfil: PerfilUsuario | null
}
