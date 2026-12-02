import { useEffect, useState } from 'react'

export function useValorComAtraso<T>(valor: T, atrasoMs: number) {
  const [valorComAtraso, setValorComAtraso] = useState(valor)

  useEffect(() => {
    const temporizador = setTimeout(() => setValorComAtraso(valor), atrasoMs)
    return () => clearTimeout(temporizador)
  }, [valor, atrasoMs])

  return valorComAtraso
}
