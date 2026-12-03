import { useState } from 'react'
import { Alert, Button } from '@mui/material'
import { zodResolver } from '@hookform/resolvers/zod'
import { FormProvider, useForm, type Path } from 'react-hook-form'
import { interpretarErroApi } from '../../../../shared/api/erroApi'
import { Secao } from '../../../../shared/components/Secao/Secao'
import type { Categoria } from '../../../categoria'
import {
  paraPerfilRequest,
  perfilPrestadorSchema,
  valoresDoPerfil,
  type PerfilPrestadorFormulario,
  type PerfilPrestadorValidado,
} from '../../schemas/perfilPrestadorSchema'
import type { PerfilPrestador, PerfilPrestadorRequest, TipoContato } from '../../types'
import { CamposAtuacao } from '../CamposAtuacao/CamposAtuacao'
import { CamposContatos } from '../CamposContatos/CamposContatos'
import { CamposDisponibilidade } from '../CamposDisponibilidade/CamposDisponibilidade'
import { CamposIdentificacao } from '../CamposIdentificacao/CamposIdentificacao'
import { CamposServicos } from '../CamposServicos/CamposServicos'
import { BarraSalvar, Formulario } from './FormularioPerfilPrestadorStyles'

const MENSAGEM_REVISAR = 'Revise os campos destacados antes de salvar.'

const CAMPOS_RAIZ = new Set<string>([
  'nomeProfissional',
  'descricao',
  'anosExperiencia',
  'cidade',
  'raioAtendimentoKm',
  'categoriaIds',
  'regioes',
  'contatos',
  'servicos',
  'disponibilidades',
])

const CAMPO_DA_API: Record<string, string> = {
  cidadeId: 'cidade',
  regiaoCidadeIds: 'regioes',
}

function campoDoFormulario(campoApi: string) {
  const caminho = campoApi.replace(/\[(\d+)\]/g, '.$1')
  const [raiz, ...resto] = caminho.split('.')
  const raizFormulario = CAMPO_DA_API[raiz] ?? raiz
  return CAMPOS_RAIZ.has(raizFormulario)
    ? ([raizFormulario, ...resto].join('.') as Path<PerfilPrestadorFormulario>)
    : null
}

interface FormularioPerfilPrestadorProps {
  perfil: PerfilPrestador | null
  nomeSugerido: string
  categorias: Categoria[]
  tiposContato: TipoContato[]
  salvando: boolean
  aoSalvar: (dados: PerfilPrestadorRequest) => Promise<PerfilPrestador>
}

export function FormularioPerfilPrestador({
  perfil,
  nomeSugerido,
  categorias,
  tiposContato,
  salvando,
  aoSalvar,
}: FormularioPerfilPrestadorProps) {
  const [mensagemErro, setMensagemErro] = useState<string | null>(null)
  const formulario = useForm<PerfilPrestadorFormulario, unknown, PerfilPrestadorValidado>({
    resolver: zodResolver(perfilPrestadorSchema),
    defaultValues: valoresDoPerfil(perfil, nomeSugerido),
  })
  const { handleSubmit, setError, reset } = formulario

  const aplicarErrosDaApi = (campos: Record<string, string>) => {
    const errosAplicaveis = Object.entries(campos).flatMap(([campoApi, mensagem]) => {
      const campo = campoDoFormulario(campoApi)
      return campo ? [{ campo, mensagem }] : []
    })
    errosAplicaveis.forEach(({ campo, mensagem }, indice) =>
      setError(campo, { type: 'api', message: mensagem }, { shouldFocus: indice === 0 }),
    )
    return errosAplicaveis.length > 0
  }

  const salvar = handleSubmit(
    async (dados) => {
      setMensagemErro(null)
      try {
        const salvo = await aoSalvar(paraPerfilRequest(dados))
        reset(valoresDoPerfil(salvo, nomeSugerido))
      } catch (erro) {
        const erroApi = interpretarErroApi(erro)
        setMensagemErro(aplicarErrosDaApi(erroApi.campos) ? MENSAGEM_REVISAR : erroApi.mensagem)
      }
    },
    () => setMensagemErro(MENSAGEM_REVISAR),
  )

  return (
    <FormProvider {...formulario}>
      <Formulario onSubmit={salvar} noValidate>
        <Secao titulo="Sobre você" descricao="O que o cliente vê no topo do seu perfil.">
          <CamposIdentificacao />
        </Secao>

        <Secao titulo="Onde e no que você trabalha" descricao="Categorias e cidades definem em quais buscas você aparece.">
          <CamposAtuacao categorias={categorias} />
        </Secao>

        <Secao titulo="Contatos" descricao="Por onde o cliente fala com você depois de enviar a solicitação.">
          <CamposContatos tiposContato={tiposContato} />
        </Secao>

        <Secao titulo="Serviços e preços" descricao="Opcional. O menor preço aparece no seu cartão na busca.">
          <CamposServicos categorias={categorias} />
        </Secao>

        <Secao
          titulo="Dias e horários"
          descricao="Opcional e só informativo: mostra quando você costuma atender. Não é uma agenda de reservas."
        >
          <CamposDisponibilidade />
        </Secao>

        <BarraSalvar>
          {mensagemErro && (
            <Alert severity="error" role="alert">
              {mensagemErro}
            </Alert>
          )}
          <Button type="submit" size="large" loading={salvando}>
            {perfil ? 'Salvar perfil' : 'Criar perfil'}
          </Button>
        </BarraSalvar>
      </Formulario>
    </FormProvider>
  )
}
