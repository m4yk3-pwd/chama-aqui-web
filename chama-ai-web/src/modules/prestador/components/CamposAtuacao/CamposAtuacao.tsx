import { useState } from 'react'
import { Button, Chip } from '@mui/material'
import { Controller, useWatch } from 'react-hook-form'
import { CampoTexto } from '../../../../shared/components/CampoTexto/CampoTexto'
import { Icon } from '../../../../theme'
import { IconeCategoria, type Categoria } from '../../../categoria'
import { SeletorRegioes } from '../../../localizacao'
import { useFormularioPerfil } from '../../hooks/useFormularioPerfil'
import { LIMITES_PERFIL } from '../../schemas/perfilPrestadorSchema'
import {
  AcoesLocalizacao,
  Bloco,
  Campos,
  CampoRaio,
  DescricaoBloco,
  Erro,
  ListaCategorias,
  RotuloBloco,
  SituacaoLocalizacao,
} from './CamposAtuacaoStyles'

const CASAS_DECIMAIS_COORDENADA = 6

const MENSAGEM_ERRO_LOCALIZACAO: Record<number, string> = {
  1: 'Permita o acesso à localização no navegador para usar este recurso.',
  2: 'Não foi possível descobrir sua localização agora.',
  3: 'A localização demorou demais para responder. Tente de novo.',
}

function arredondarCoordenada(valor: number) {
  return Number(valor.toFixed(CASAS_DECIMAIS_COORDENADA))
}

interface CamposAtuacaoProps {
  categorias: Categoria[]
}

export function CamposAtuacao({ categorias }: CamposAtuacaoProps) {
  const { control, setValue } = useFormularioPerfil()
  const localizacao = useWatch({ control, name: 'localizacao' })
  const [buscandoLocalizacao, setBuscandoLocalizacao] = useState(false)
  const [erroLocalizacao, setErroLocalizacao] = useState<string | null>(null)

  const usarLocalizacaoAtual = () => {
    if (!navigator.geolocation) {
      setErroLocalizacao('Seu navegador não informa a localização.')
      return
    }
    setErroLocalizacao(null)
    setBuscandoLocalizacao(true)
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setBuscandoLocalizacao(false)
        setValue(
          'localizacao',
          { latitude: arredondarCoordenada(coords.latitude), longitude: arredondarCoordenada(coords.longitude) },
          { shouldDirty: true },
        )
      },
      (erro) => {
        setBuscandoLocalizacao(false)
        setErroLocalizacao(MENSAGEM_ERRO_LOCALIZACAO[erro.code] ?? MENSAGEM_ERRO_LOCALIZACAO[2])
      },
    )
  }

  const removerLocalizacao = () => {
    setValue('localizacao', null, { shouldDirty: true })
    setValue('raioAtendimentoKm', '', { shouldDirty: true })
  }

  return (
    <Campos>
      <Controller
        name="categoriaIds"
        control={control}
        render={({ field, fieldState }) => {
          const limiteAtingido = field.value.length >= LIMITES_PERFIL.categorias
          const alternar = (id: string) =>
            field.onChange(field.value.includes(id) ? field.value.filter((atual) => atual !== id) : [...field.value, id])

          return (
            <Bloco role="group" aria-labelledby="rotulo-categorias-perfil">
              <RotuloBloco variant="subtitle1" id="rotulo-categorias-perfil">
                Categorias
              </RotuloBloco>
              <DescricaoBloco variant="body2">
                Escolha até {LIMITES_PERFIL.categorias} áreas em que você trabalha.
              </DescricaoBloco>
              <ListaCategorias>
                {categorias.map((categoria) => {
                  const selecionada = field.value.includes(categoria.id)
                  return (
                    <li key={categoria.id}>
                      <Chip
                        label={categoria.nome}
                        icon={<IconeCategoria categoria={categoria} size="sm" />}
                        color={selecionada ? 'primary' : 'default'}
                        variant={selecionada ? 'filled' : 'outlined'}
                        onClick={() => alternar(categoria.id)}
                        disabled={!selecionada && limiteAtingido}
                        aria-pressed={selecionada}
                      />
                    </li>
                  )
                })}
              </ListaCategorias>
              {fieldState.error && (
                <Erro variant="caption" role="alert">
                  {fieldState.error.message}
                </Erro>
              )}
            </Bloco>
          )
        }}
      />

      <Bloco role="group" aria-labelledby="rotulo-regioes-perfil">
        <RotuloBloco variant="subtitle1" id="rotulo-regioes-perfil">
          Cidades onde você atende
        </RotuloBloco>
        <DescricaoBloco variant="body2">Você aparece na busca de cada cidade escolhida.</DescricaoBloco>
        <Controller
          name="regioes"
          control={control}
          render={({ field, fieldState }) => (
            <SeletorRegioes
              valor={field.value}
              aoMudar={field.onChange}
              maximo={LIMITES_PERFIL.regioes}
              erro={fieldState.error?.message}
            />
          )}
        />
      </Bloco>

      <Bloco role="group" aria-labelledby="rotulo-localizacao-perfil">
        <RotuloBloco variant="subtitle1" id="rotulo-localizacao-perfil">
          Localização (opcional)
        </RotuloBloco>
        <DescricaoBloco variant="body2">
          Permite que clientes próximos encontrem você pela distância. O endereço exato não é mostrado.
        </DescricaoBloco>
        <SituacaoLocalizacao variant="body2" aria-live="polite">
          {localizacao ? (
            <>
              <Icon name="checkCirculo" size="sm" color="success" />
              Localização definida
            </>
          ) : (
            'Nenhuma localização definida.'
          )}
        </SituacaoLocalizacao>
        <AcoesLocalizacao>
          <Button
            variant="outlined"
            size="small"
            onClick={usarLocalizacaoAtual}
            loading={buscandoLocalizacao}
            startIcon={<Icon name="cidade" size="sm" />}
          >
            {localizacao ? 'Atualizar para minha localização atual' : 'Usar minha localização atual'}
          </Button>
          {localizacao && (
            <Button variant="text" size="small" color="error" onClick={removerLocalizacao}>
              Remover localização
            </Button>
          )}
        </AcoesLocalizacao>
        {erroLocalizacao && (
          <Erro variant="caption" role="alert">
            {erroLocalizacao}
          </Erro>
        )}
        {localizacao && (
          <CampoRaio>
            <CampoTexto
              control={control}
              name="raioAtendimentoKm"
              label="Raio de atendimento em km (opcional)"
              inputMode="decimal"
              helperText="Até onde você costuma ir a partir desse ponto."
            />
          </CampoRaio>
        )}
      </Bloco>
    </Campos>
  )
}
