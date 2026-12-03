import { useState } from 'react'
import { Autocomplete, TextField } from '@mui/material'
import { useValorComAtraso } from '../../../../shared/hooks/useValorComAtraso'
import { useCidades } from '../../hooks/useCidades'
import { useEstados } from '../../hooks/useEstados'
import type { CidadeSelecionada } from '../../types'
import { Container } from './SeletorCidadeStyles'

const ATRASO_BUSCA_CIDADE_MS = 300

interface SeletorCidadeProps {
  valor: CidadeSelecionada | null
  aoMudar: (cidade: CidadeSelecionada | null) => void
  erro?: string
}

export function SeletorCidade({ valor, aoMudar, erro }: SeletorCidadeProps) {
  const estados = useEstados()
  const [siglaEstado, setSiglaEstado] = useState(valor?.uf ?? '')
  const [textoCidade, setTextoCidade] = useState(valor?.nome ?? '')
  const [idValorAnterior, setIdValorAnterior] = useState(valor?.id ?? null)

  if ((valor?.id ?? null) !== idValorAnterior) {
    setIdValorAnterior(valor?.id ?? null)
    setTextoCidade(valor?.nome ?? '')
    if (valor) {
      setSiglaEstado(valor.uf)
    }
  }

  const nomeBuscado = useValorComAtraso(textoCidade.trim(), ATRASO_BUSCA_CIDADE_MS)
  const cidades = useCidades(siglaEstado, nomeBuscado)

  const aoMudarEstado = (sigla: string) => {
    setSiglaEstado(sigla)
    if (valor && valor.uf !== sigla) {
      aoMudar(null)
    }
  }

  return (
    <Container>
      <TextField
        select
        label="Estado"
        value={siglaEstado}
        onChange={(evento) => aoMudarEstado(evento.target.value)}
        error={estados.isError}
        helperText={estados.isError ? 'Estados indisponíveis.' : undefined}
        slotProps={{ select: { native: true }, inputLabel: { shrink: true } }}
      >
        <option value="">UF</option>
        {estados.data?.map((estado) => (
          <option key={estado.id} value={estado.sigla} title={estado.nome}>
            {estado.sigla}
          </option>
        ))}
      </TextField>
      <Autocomplete<CidadeSelecionada>
        options={cidades.data ?? []}
        value={valor}
        onChange={(_, cidade) => aoMudar(cidade && { id: cidade.id, nome: cidade.nome, uf: cidade.uf })}
        inputValue={textoCidade}
        onInputChange={(_, texto) => setTextoCidade(texto)}
        getOptionLabel={(cidade) => cidade.nome}
        isOptionEqualToValue={(opcao, selecionada) => opcao.id === selecionada.id}
        filterOptions={(opcoes) => opcoes}
        loading={cidades.isFetching}
        disabled={!siglaEstado}
        loadingText="Buscando cidades..."
        noOptionsText={cidades.isError ? 'Não foi possível carregar as cidades.' : 'Nenhuma cidade encontrada.'}
        renderInput={(parametros) => (
          <TextField
            {...parametros}
            label="Cidade"
            placeholder={siglaEstado ? 'Digite a cidade' : 'Escolha o estado'}
            error={!!erro}
            helperText={erro}
          />
        )}
      />
    </Container>
  )
}
