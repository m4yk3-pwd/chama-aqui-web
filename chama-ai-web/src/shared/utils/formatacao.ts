const formatadorMoeda = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })

const formatadorNota = new Intl.NumberFormat('pt-BR', {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
})

export function formatarMoeda(valor: number) {
  return formatadorMoeda.format(valor)
}

export function formatarNota(nota: number) {
  return formatadorNota.format(nota)
}

export function iniciaisDoNome(nome: string) {
  const partes = nome.trim().split(/\s+/).filter(Boolean)
  if (partes.length === 0) {
    return ''
  }
  const primeira = partes[0][0]
  const ultima = partes.length > 1 ? partes[partes.length - 1][0] : ''
  return `${primeira}${ultima}`.toUpperCase()
}

const formatadorData = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'short' })

export function formatarData(dataIso: string) {
  return formatadorData.format(new Date(dataIso))
}

export function formatarTelefone(telefone: string) {
  const digitos = telefone.replace(/\D/g, '')
  if (digitos.length === 11) {
    return `(${digitos.slice(0, 2)}) ${digitos.slice(2, 7)}-${digitos.slice(7)}`
  }
  if (digitos.length === 10) {
    return `(${digitos.slice(0, 2)}) ${digitos.slice(2, 6)}-${digitos.slice(6)}`
  }
  return telefone
}

const formatadorDataHora = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'short', timeStyle: 'short' })

export function formatarDataHora(dataIso: string) {
  return formatadorDataHora.format(new Date(dataIso))
}
