import { useMutation } from '@tanstack/react-query'
import { useAuth } from './useAuth'

export function useEntrar() {
  const { entrar } = useAuth()
  return useMutation({ mutationFn: entrar })
}
