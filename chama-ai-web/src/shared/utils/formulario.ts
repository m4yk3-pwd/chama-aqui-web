import type { FieldValues, Path, UseFormSetError } from 'react-hook-form'
import type { ErroApi } from '../api/erroApi'

export function aplicarErrosNosCampos<T extends FieldValues>(
  erro: ErroApi,
  setError: UseFormSetError<T>,
  camposDoFormulario: readonly Path<T>[],
): boolean {
  const camposComErro = camposDoFormulario.filter((campo) => erro.campos[campo])

  camposComErro.forEach((campo, indice) => {
    setError(campo, { type: 'api', message: erro.campos[campo] }, { shouldFocus: indice === 0 })
  })

  return camposComErro.length > 0
}
