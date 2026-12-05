import { useState } from 'react'
import { Alert, Button } from '@mui/material'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm, useWatch } from 'react-hook-form'
import { interpretarErroApi } from '../../../../shared/api/erroApi'
import { CampoTexto } from '../../../../shared/components/CampoTexto/CampoTexto'
import { Dialogo } from '../../../../shared/components/Dialogo/Dialogo'
import { aplicarErrosNosCampos } from '../../../../shared/utils/formulario'
import type { IconName } from '../../../../theme'
import { IconeCategoria, type Categoria } from '../../../categoria'
import { categoriaSchema, LIMITES_CATEGORIA, type CategoriaFormulario } from '../../schemas/categoriaSchema'
import type { CategoriaRequest } from '../../types'
import { MarcadorIcone } from '../MarcadorIcone/MarcadorIcone'
import { LinhaIcone } from './DialogoCategoriaStyles'

const CAMPOS: (keyof CategoriaFormulario)[] = ['nome', 'descricao', 'icone']
const STATUS_CONFLITO = 409
const SELECT_NATIVO = { select: { native: true }, inputLabel: { shrink: true } }

const OPCOES_ICONE: { valor: IconName; rotulo: string }[] = [
  { valor: 'eletrica', rotulo: 'Elétrica' },
  { valor: 'encanador', rotulo: 'Hidráulica' },
  { valor: 'limpeza', rotulo: 'Limpeza' },
  { valor: 'beleza', rotulo: 'Beleza' },
  { valor: 'reformas', rotulo: 'Reformas e construção' },
  { valor: 'ferramenta', rotulo: 'Manutenção e reparos' },
  { valor: 'aulas', rotulo: 'Aulas e educação' },
  { valor: 'automotivo', rotulo: 'Automotivo' },
  { valor: 'tecnologia', rotulo: 'Tecnologia' },
  { valor: 'comercioLocal', rotulo: 'Comércio local' },
  { valor: 'comunidade', rotulo: 'Pessoas e cuidados' },
  { valor: 'categorias', rotulo: 'Genérico' },
]

interface DialogoCategoriaProps {
  aberto: boolean
  categoria: Categoria | null
  salvando: boolean
  aoSalvar: (dados: CategoriaRequest) => Promise<unknown>
  aoFechar: () => void
}

export function DialogoCategoria({ aberto, categoria, salvando, aoSalvar, aoFechar }: DialogoCategoriaProps) {
  const [mensagemErro, setMensagemErro] = useState<string | null>(null)
  const { control, handleSubmit, setError } = useForm<CategoriaFormulario>({
    resolver: zodResolver(categoriaSchema),
    defaultValues: {
      nome: categoria?.nome ?? '',
      descricao: categoria?.descricao ?? '',
      icone: categoria?.icone ?? '',
    },
  })
  const icone = useWatch({ control, name: 'icone' })
  const iconeForaDaLista =
    categoria?.icone && !OPCOES_ICONE.some((opcao) => opcao.valor === categoria.icone) ? categoria.icone : null

  const salvar = handleSubmit(async (dados) => {
    setMensagemErro(null)
    try {
      await aoSalvar({
        nome: dados.nome,
        descricao: dados.descricao || null,
        icone: dados.icone || null,
      })
    } catch (erro) {
      const erroApi = interpretarErroApi(erro)
      if (erroApi.status === STATUS_CONFLITO) {
        setError('nome', { type: 'api', message: erroApi.mensagem }, { shouldFocus: true })
        return
      }
      if (!aplicarErrosNosCampos(erroApi, setError, CAMPOS)) {
        setMensagemErro(erroApi.mensagem)
      }
    }
  })

  return (
    <Dialogo
      aberto={aberto}
      titulo={categoria ? 'Editar categoria' : 'Nova categoria'}
      subtitulo={categoria?.nome}
      fechamentoBloqueado={salvando}
      aoEnviar={salvar}
      aoFechar={aoFechar}
      acoes={
        <>
          <Button variant="outlined" onClick={aoFechar} disabled={salvando}>
            Cancelar
          </Button>
          <Button type="submit" loading={salvando}>
            {categoria ? 'Salvar alterações' : 'Criar categoria'}
          </Button>
        </>
      }
    >
      {mensagemErro && <Alert severity="error">{mensagemErro}</Alert>}
      <CampoTexto
        control={control}
        name="nome"
        label="Nome"
        required
        autoFocus
        helperText={categoria ? 'Mudar o nome também muda o endereço (slug) da categoria.' : undefined}
        slotProps={{ htmlInput: { maxLength: LIMITES_CATEGORIA.nome } }}
      />
      <CampoTexto
        control={control}
        name="descricao"
        label="Descrição (opcional)"
        multiline
        minRows={2}
        maxRows={6}
        slotProps={{ htmlInput: { maxLength: LIMITES_CATEGORIA.descricao } }}
      />
      <LinhaIcone>
        <CampoTexto control={control} name="icone" label="Ícone" select slotProps={SELECT_NATIVO}>
          <option value="">Automático</option>
          {iconeForaDaLista && <option value={iconeForaDaLista}>{iconeForaDaLista}</option>}
          {OPCOES_ICONE.map((opcao) => (
            <option key={opcao.valor} value={opcao.valor}>
              {opcao.rotulo}
            </option>
          ))}
        </CampoTexto>
        <MarcadorIcone>
          <IconeCategoria categoria={{ icone: icone || null, slug: categoria?.slug ?? '' }} />
        </MarcadorIcone>
      </LinhaIcone>
    </Dialogo>
  )
}
