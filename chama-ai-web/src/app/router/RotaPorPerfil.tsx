import { Navigate, Outlet } from 'react-router'
import { useAuth, type PerfilUsuario } from '../../modules/auth'

interface RotaPorPerfilProps {
  perfis: PerfilUsuario[]
}

export function RotaPorPerfil({ perfis }: RotaPorPerfilProps) {
  const { usuario } = useAuth()

  if (!usuario?.perfil || !perfis.includes(usuario.perfil)) {
    return <Navigate to="/" replace />
  }

  return <Outlet />
}
