import { Navigate, Outlet, useLocation } from 'react-router'
import { useAuth } from '../../modules/auth'
import { TelaCarregando } from '../../shared/components/TelaCarregando/TelaCarregando'

export function RotaPrivada() {
  const { usuario, carregandoSessao } = useAuth()
  const location = useLocation()

  if (carregandoSessao) {
    return <TelaCarregando />
  }

  if (!usuario) {
    return <Navigate to="/entrar" replace state={{ de: `${location.pathname}${location.search}` }} />
  }

  return <Outlet />
}
