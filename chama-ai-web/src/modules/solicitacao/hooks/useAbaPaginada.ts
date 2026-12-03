import { useSearchParams } from 'react-router'

interface Aba {
  valor: string
}

export function useAbaPaginada<T extends Aba>(abas: readonly T[]) {
  const [parametros, setParametros] = useSearchParams()
  const aba = abas.find((opcao) => opcao.valor === parametros.get('aba')) ?? abas[0]
  const pagina = Math.max(0, Math.floor(Number(parametros.get('pagina')) || 1) - 1)

  const mudarAba = (valor: string) => setParametros(valor === abas[0].valor ? {} : { aba: valor })

  const mudarPagina = (novaPagina: number) => {
    const novosParametros = new URLSearchParams(parametros)
    if (novaPagina > 0) {
      novosParametros.set('pagina', String(novaPagina + 1))
    } else {
      novosParametros.delete('pagina')
    }
    setParametros(novosParametros)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return { aba, pagina, mudarAba, mudarPagina }
}
