import { useFormContext } from 'react-hook-form'
import type { PerfilPrestadorFormulario, PerfilPrestadorValidado } from '../schemas/perfilPrestadorSchema'

export function useFormularioPerfil() {
  return useFormContext<PerfilPrestadorFormulario, unknown, PerfilPrestadorValidado>()
}
