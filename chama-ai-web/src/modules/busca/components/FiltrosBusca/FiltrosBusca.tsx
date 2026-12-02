import { Button, InputAdornment } from '@mui/material'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { CampoTexto } from '../../../../shared/components/CampoTexto/CampoTexto'
import type { Categoria } from '../../../categoria'
import type { DiaSemana } from '../../../prestador'
import { DIAS_SEMANA } from '../../hooks/useFiltrosBusca'
import {
  converterPreco,
  filtrosBuscaSchema,
  type FiltrosBuscaFormulario,
} from '../../schemas/filtrosBuscaSchema'
import type { FiltrosBusca as ValoresFiltros } from '../../types'
import { Acoes, Formulario } from './FiltrosBuscaStyles'

const ROTULO_DIA: Record<DiaSemana, string> = {
  DOMINGO: 'Domingo',
  SEGUNDA: 'Segunda-feira',
  TERCA: 'Terça-feira',
  QUARTA: 'Quarta-feira',
  QUINTA: 'Quinta-feira',
  SEXTA: 'Sexta-feira',
  SABADO: 'Sábado',
}

const OPCOES_NOTA = [
  { valor: '3', rotulo: '3 ou mais' },
  { valor: '4', rotulo: '4 ou mais' },
  { valor: '4.5', rotulo: '4,5 ou mais' },
]

const SELECT_NATIVO = { select: { native: true }, inputLabel: { shrink: true } }

function valoresDoFormulario(valores: ValoresFiltros): FiltrosBuscaFormulario {
  return {
    categoriaId: valores.categoriaId ?? '',
    notaMinima: valores.notaMinima === null ? '' : String(valores.notaMinima),
    precoMaximo: valores.precoMaximo === null ? '' : String(valores.precoMaximo).replace('.', ','),
    dia: valores.dia ?? '',
    horario: valores.horario ?? '',
  }
}

function filtrosDoFormulario(dados: FiltrosBuscaFormulario): Partial<ValoresFiltros> {
  return {
    categoriaId: dados.categoriaId || null,
    notaMinima: dados.notaMinima ? Number(dados.notaMinima) : null,
    precoMaximo: dados.precoMaximo ? converterPreco(dados.precoMaximo) : null,
    dia: DIAS_SEMANA.find((dia) => dia === dados.dia) ?? null,
    horario: dados.horario || null,
  }
}

interface FiltrosBuscaProps {
  valores: ValoresFiltros
  categorias: Categoria[]
  aoAplicar: (alteracoes: Partial<ValoresFiltros>) => void
  aoLimpar: () => void
}

export function FiltrosBusca({ valores, categorias, aoAplicar, aoLimpar }: FiltrosBuscaProps) {
  const { control, handleSubmit } = useForm<FiltrosBuscaFormulario>({
    resolver: zodResolver(filtrosBuscaSchema),
    defaultValues: valoresDoFormulario(valores),
  })

  const aoEnviar = handleSubmit((dados) => aoAplicar(filtrosDoFormulario(dados)))

  return (
    <Formulario onSubmit={aoEnviar} aria-label="Filtros da busca" noValidate>
      <CampoTexto control={control} name="categoriaId" label="Categoria" select slotProps={SELECT_NATIVO}>
        <option value="">Todas</option>
        {categorias.map((categoria) => (
          <option key={categoria.id} value={categoria.id}>
            {categoria.nome}
          </option>
        ))}
      </CampoTexto>
      <CampoTexto control={control} name="notaMinima" label="Nota mínima" select slotProps={SELECT_NATIVO}>
        <option value="">Qualquer nota</option>
        {OPCOES_NOTA.map((opcao) => (
          <option key={opcao.valor} value={opcao.valor}>
            {opcao.rotulo}
          </option>
        ))}
      </CampoTexto>
      <CampoTexto
        control={control}
        name="precoMaximo"
        label="Preço até"
        inputMode="decimal"
        placeholder="Ex.: 150"
        helperText="Considera o menor preço inicial dos serviços."
        slotProps={{
          input: { startAdornment: <InputAdornment position="start">R$</InputAdornment> },
        }}
      />
      <CampoTexto control={control} name="dia" label="Dia de atendimento" select slotProps={SELECT_NATIVO}>
        <option value="">Qualquer dia</option>
        {DIAS_SEMANA.map((dia) => (
          <option key={dia} value={dia}>
            {ROTULO_DIA[dia]}
          </option>
        ))}
      </CampoTexto>
      <CampoTexto
        control={control}
        name="horario"
        label="Horário de atendimento"
        type="time"
        slotProps={{ inputLabel: { shrink: true } }}
      />
      <Acoes>
        <Button type="submit" fullWidth>
          Aplicar filtros
        </Button>
        <Button type="button" variant="text" fullWidth onClick={aoLimpar}>
          Limpar filtros
        </Button>
      </Acoes>
    </Formulario>
  )
}
