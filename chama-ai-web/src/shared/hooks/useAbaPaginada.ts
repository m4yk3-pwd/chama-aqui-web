import { useSearchParams } from 'react-router'

interface Aba {
  valor: string
}

const PARAMETRO_ABA = 'aba'
const PARAMETRO_PAGINA = 'pagina'

export function useAbaPaginada<T extends Aba>(abas: readonly T[]) {
  const [parametros, setParametros] = useSearchParams()
  const aba = abas.find((opcao) => opcao.valor === parametros.get(PARAMETRO_ABA)) ?? abas[0]
  const pagina = Math.max(0, Math.floor(Number(parametros.get(PARAMETRO_PAGINA)) || 1) - 1)

  const mudarAba = (valor: string) => {
    const novosParametros = new URLSearchParams(parametros)
    novosParametros.delete(PARAMETRO_PAGINA)
    if (valor === abas[0].valor) {
      novosParametros.delete(PARAMETRO_ABA)
    } else {
      novosParametros.set(PARAMETRO_ABA, valor)
    }
    setParametros(novosParametros)
  }

  const mudarPagina = (novaPagina: number) => {
    const novosParametros = new URLSearchParams(parametros)
    if (novaPagina > 0) {
      novosParametros.set(PARAMETRO_PAGINA, String(novaPagina + 1))
    } else {
      novosParametros.delete(PARAMETRO_PAGINA)
    }
    setParametros(novosParametros)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return { aba, pagina, mudarAba, mudarPagina }
}
