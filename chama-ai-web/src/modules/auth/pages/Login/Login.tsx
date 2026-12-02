import { useState } from 'react'
import { Button } from '@mui/material'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { interpretarErroApi } from '../../../../shared/api/erroApi'
import { CampoTexto } from '../../../../shared/components/CampoTexto/CampoTexto'
import { aplicarErrosNosCampos } from '../../../../shared/utils/formulario'
import { CampoSenha } from '../../components/CampoSenha/CampoSenha'
import { FormularioAutenticacao } from '../../components/FormularioAutenticacao/FormularioAutenticacao'
import { useEntrar } from '../../hooks/useEntrar'
import { loginSchema, type LoginFormulario } from '../../schemas/loginSchema'

const CAMPOS: (keyof LoginFormulario)[] = ['email', 'senha']

export function Login() {
  const entrar = useEntrar()
  const [mensagemErro, setMensagemErro] = useState<string | null>(null)
  const { control, handleSubmit, setError } = useForm<LoginFormulario>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', senha: '' },
  })

  const aoEnviar = handleSubmit((dados) => {
    setMensagemErro(null)
    entrar.mutate(dados, {
      onError: (erro) => {
        const erroApi = interpretarErroApi(erro)
        if (!aplicarErrosNosCampos(erroApi, setError, CAMPOS)) {
          setMensagemErro(erroApi.mensagem)
        }
      },
    })
  })

  return (
    <FormularioAutenticacao
      titulo="Entrar"
      subtitulo="Que bom te ver por aqui de novo."
      mensagemErro={mensagemErro}
      onSubmit={aoEnviar}
      rodape={{ texto: 'Ainda não tem conta?', rotuloLink: 'Cadastre-se', destino: '/cadastro' }}
    >
      <CampoTexto control={control} name="email" label="E-mail" type="email" autoComplete="email" />
      <CampoSenha control={control} name="senha" label="Senha" autoComplete="current-password" />
      <Button type="submit" size="large" fullWidth loading={entrar.isPending}>
        Entrar
      </Button>
    </FormularioAutenticacao>
  )
}
