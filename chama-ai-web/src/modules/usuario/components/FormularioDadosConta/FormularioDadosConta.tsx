import { useState } from 'react'
import { Alert, Button } from '@mui/material'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { interpretarErroApi } from '../../../../shared/api/erroApi'
import { CampoTexto } from '../../../../shared/components/CampoTexto/CampoTexto'
import { formatarTelefone } from '../../../../shared/utils/formatacao'
import { aplicarErrosNosCampos } from '../../../../shared/utils/formulario'
import { apenasDigitos } from '../../../../shared/utils/validacao'
import { dadosContaSchema, type DadosContaFormulario } from '../../schemas/dadosContaSchema'
import type { AtualizacaoContaRequest, MinhaConta } from '../../types'
import { AreaAcoes, Campos, Formulario } from './FormularioDadosContaStyles'

const CAMPOS: (keyof DadosContaFormulario)[] = ['nome', 'email', 'telefone']
const STATUS_CONFLITO = 409

interface FormularioDadosContaProps {
  conta: MinhaConta
  salvando: boolean
  aoSalvar: (dados: AtualizacaoContaRequest) => Promise<unknown>
}

export function FormularioDadosConta({ conta, salvando, aoSalvar }: FormularioDadosContaProps) {
  const [mensagemErro, setMensagemErro] = useState<string | null>(null)
  const {
    control,
    handleSubmit,
    setError,
    reset,
    formState: { isDirty },
  } = useForm<DadosContaFormulario>({
    resolver: zodResolver(dadosContaSchema),
    defaultValues: {
      nome: conta.nome,
      email: conta.email,
      telefone: conta.telefone ? formatarTelefone(conta.telefone) : '',
    },
  })

  const salvar = handleSubmit(async (dados) => {
    setMensagemErro(null)
    try {
      await aoSalvar({
        nome: dados.nome,
        email: dados.email,
        telefone: dados.telefone ? apenasDigitos(dados.telefone) : null,
      })
      reset(dados)
    } catch (erro) {
      const erroApi = interpretarErroApi(erro)
      if (erroApi.status === STATUS_CONFLITO) {
        setError('email', { type: 'api', message: erroApi.mensagem }, { shouldFocus: true })
        return
      }
      if (!aplicarErrosNosCampos(erroApi, setError, CAMPOS)) {
        setMensagemErro(erroApi.mensagem)
      }
    }
  })

  return (
    <Formulario onSubmit={salvar} noValidate>
      {mensagemErro && <Alert severity="error">{mensagemErro}</Alert>}
      <Campos>
        <CampoTexto control={control} name="nome" label="Nome completo" autoComplete="name" />
        <CampoTexto
          control={control}
          name="email"
          label="E-mail"
          type="email"
          autoComplete="email"
          helperText="Se trocar, use o novo e-mail no próximo login."
        />
        <CampoTexto
          control={control}
          name="telefone"
          label="Telefone (opcional)"
          type="tel"
          autoComplete="tel"
          helperText="Com DDD. Usado para o contato nas solicitações."
        />
      </Campos>
      <AreaAcoes>
        <Button type="submit" loading={salvando} disabled={!isDirty}>
          Salvar alterações
        </Button>
      </AreaAcoes>
    </Formulario>
  )
}
