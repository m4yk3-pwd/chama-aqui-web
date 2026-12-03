import { useState } from 'react'
import { Autocomplete, Chip, TextField } from '@mui/material'
import { Icon } from '../../../../theme'
import { useValorComAtraso } from '../../../../shared/hooks/useValorComAtraso'
import { useCidades } from '../../hooks/useCidades'
import { useEstados } from '../../hooks/useEstados'
import type { CidadeSelecionada } from '../../types'
import { Busca, Container, Erro, ListaCidades } from './SeletorRegioesStyles'

const ATRASO_BUSCA_CIDADE_MS = 300

interface SeletorRegioesProps {
  valor: CidadeSelecionada[]
  aoMudar: (cidades: CidadeSelecionada[]) => void
  maximo: number
  erro?: string
}

function rotuloCidade(cidade: CidadeSelecionada) {
  return `${cidade.nome}/${cidade.uf}`
}

export function SeletorRegioes({ valor, aoMudar, maximo, erro }: SeletorRegioesProps) {
  const estados = useEstados()
  const [siglaEstado, setSiglaEstado] = useState(valor[0]?.uf ?? '')
  const [textoCidade, setTextoCidade] = useState('')
  const nomeBuscado = useValorComAtraso(textoCidade.trim(), ATRASO_BUSCA_CIDADE_MS)
  const cidades = useCidades(siglaEstado, nomeBuscado)
  const idsSelecionados = new Set(valor.map((cidade) => cidade.id))
  const limiteAtingido = valor.length >= maximo

  const adicionar = (cidade: CidadeSelecionada | null) => {
    setTextoCidade('')
    if (cidade && !idsSelecionados.has(cidade.id)) {
      aoMudar([...valor, { id: cidade.id, nome: cidade.nome, uf: cidade.uf }])
    }
  }

  const remover = (id: string) => aoMudar(valor.filter((cidade) => cidade.id !== id))

  return (
    <Container>
      <Busca>
        <TextField
          select
          label="Estado"
          value={siglaEstado}
          onChange={(evento) => setSiglaEstado(evento.target.value)}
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
          options={(cidades.data ?? []).filter((cidade) => !idsSelecionados.has(cidade.id))}
          value={null}
          onChange={(_, cidade) => adicionar(cidade)}
          inputValue={textoCidade}
          onInputChange={(_, texto, motivo) => {
            if (motivo === 'input' || motivo === 'clear') {
              setTextoCidade(texto)
            }
          }}
          getOptionLabel={(cidade) => cidade.nome}
          isOptionEqualToValue={(opcao, selecionada) => opcao.id === selecionada.id}
          filterOptions={(opcoes) => opcoes}
          loading={cidades.isFetching}
          disabled={!siglaEstado || limiteAtingido}
          loadingText="Buscando cidades..."
          noOptionsText={cidades.isError ? 'Não foi possível carregar as cidades.' : 'Nenhuma cidade encontrada.'}
          renderInput={(parametros) => (
            <TextField
              {...parametros}
              label="Adicionar cidade"
              placeholder={siglaEstado ? 'Digite a cidade' : 'Escolha o estado'}
              error={!!erro}
              helperText={limiteAtingido ? `Limite de ${maximo} cidades atingido.` : `${valor.length} de ${maximo} cidades`}
            />
          )}
        />
      </Busca>
      {erro && (
        <Erro variant="caption" role="alert">
          {erro}
        </Erro>
      )}
      {valor.length > 0 && (
        <ListaCidades aria-label="Cidades de atuação escolhidas">
          {valor.map((cidade) => (
            <li key={cidade.id}>
              <Chip
                label={rotuloCidade(cidade)}
                onDelete={() => remover(cidade.id)}
                deleteIcon={<Icon name="fechar" size="sm" role="img" aria-label={`Remover ${rotuloCidade(cidade)}`} />}
              />
            </li>
          ))}
        </ListaCidades>
      )}
    </Container>
  )
}
