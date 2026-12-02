import { Navigate, Outlet, useLocation } from 'react-router'
import { useAuth } from '../../modules/auth'
import { TelaCarregando } from '../../shared/components/TelaCarregando/TelaCarregando'

interface EstadoRedirecionamento {
  de?: string
}

export function RotaVisitante() {
  const { usuario, carregandoSessao } = useAuth()
  const location = useLocation()

  if (carregandoSessao) {
    return <TelaCarregando />
  }

  if (usuario) {
    const destino = (location.state as EstadoRedirecionamento | null)?.de ?? '/'
    return <Navigate to={destino} replace />
  }

  return <Outlet />
}
