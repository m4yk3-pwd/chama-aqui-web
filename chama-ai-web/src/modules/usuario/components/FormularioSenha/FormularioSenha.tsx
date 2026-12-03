import { useState } from 'react'
import { Alert, Button } from '@mui/material'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { interpretarErroApi } from '../../../../shared/api/erroApi'
import { aplicarErrosNosCampos } from '../../../../shared/utils/formulario'
import { CampoSenha } from '../../../auth'
import { alteracaoSenhaSchema, type AlteracaoSenhaFormulario } from '../../schemas/alteracaoSenhaSchema'
import type { AlteracaoSenhaRequest } from '../../types'
import { AreaAcoes, Campos, Formulario } from './FormularioSenhaStyles'

const CAMPOS: (keyof AlteracaoSenhaFormulario)[] = ['senhaAtual', 'novaSenha']
const STATUS_REQUISICAO_INVALIDA = 400
const VALORES_INICIAIS: AlteracaoSenhaFormulario = {
  senhaAtual: '',
  novaSenha: '',
  confirmacaoNovaSenha: '',
}

interface FormularioSenhaProps {
  salvando: boolean
  aoSalvar: (dados: AlteracaoSenhaRequest) => Promise<unknown>
}

export function FormularioSenha({ salvando, aoSalvar }: FormularioSenhaProps) {
  const [mensagemErro, setMensagemErro] = useState<string | null>(null)
  const { control, handleSubmit, setError, reset } = useForm<AlteracaoSenhaFormulario>({
    resolver: zodResolver(alteracaoSenhaSchema),
    defaultValues: VALORES_INICIAIS,
  })

  const salvar = handleSubmit(async ({ senhaAtual, novaSenha }) => {
    setMensagemErro(null)
    try {
      await aoSalvar({ senhaAtual, novaSenha })
      reset(VALORES_INICIAIS)
    } catch (erro) {
      const erroApi = interpretarErroApi(erro)
      if (aplicarErrosNosCampos(erroApi, setError, CAMPOS)) {
        return
      }
      if (erroApi.status === STATUS_REQUISICAO_INVALIDA) {
        setError('senhaAtual', { type: 'api', message: erroApi.mensagem }, { shouldFocus: true })
        return
      }
      setMensagemErro(erroApi.mensagem)
    }
  })

  return (
    <Formulario onSubmit={salvar} noValidate>
      {mensagemErro && <Alert severity="error">{mensagemErro}</Alert>}
      <Campos>
        <CampoSenha control={control} name="senhaAtual" label="Senha atual" autoComplete="current-password" />
        <CampoSenha
          control={control}
          name="novaSenha"
          label="Nova senha"
          autoComplete="new-password"
          helperText="Mínimo de 8 caracteres."
        />
        <CampoSenha
          control={control}
          name="confirmacaoNovaSenha"
          label="Confirmar nova senha"
          autoComplete="new-password"
        />
      </Campos>
      <AreaAcoes>
        <Button type="submit" loading={salvando}>
          Trocar senha
        </Button>
      </AreaAcoes>
    </Formulario>
  )
}
