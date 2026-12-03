import { useQuery } from '@tanstack/react-query'
import { useAuth } from '../../auth'
import * as favoritoApi from '../api/favoritoApi'

export function chaveIdsFavoritos(usuarioId: string | undefined) {
  return ['favoritos', 'ids', usuarioId] as const
}

export function useIdsFavoritos() {
  const { usuario } = useAuth()

  return useQuery({
    queryKey: chaveIdsFavoritos(usuario?.id),
    queryFn: favoritoApi.listarIdsFavoritos,
    enabled: usuario?.perfil === 'CLIENTE',
    select: (ids) => new Set(ids),
  })
}
