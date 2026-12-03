import { useState } from 'react'
import { Button } from '@mui/material'
import { zodResolver } from '@hookform/resolvers/zod'
import { Controller, useForm } from 'react-hook-form'
import { useSearchParams } from 'react-router'
import { interpretarErroApi } from '../../../../shared/api/erroApi'
import { CampoCheckbox } from '../../../../shared/components/CampoCheckbox/CampoCheckbox'
import { CampoTexto } from '../../../../shared/components/CampoTexto/CampoTexto'
import { aplicarErrosNosCampos } from '../../../../shared/utils/formulario'
import { apenasDigitos } from '../../../../shared/utils/validacao'
import { CampoSenha } from '../../components/CampoSenha/CampoSenha'
import { FormularioAutenticacao } from '../../components/FormularioAutenticacao/FormularioAutenticacao'
import { SeletorPerfil } from '../../components/SeletorPerfil/SeletorPerfil'
import { useCadastrar } from '../../hooks/useCadastrar'
import { cadastroSchema, type CadastroFormulario } from '../../schemas/cadastroSchema'

const CAMPOS: (keyof CadastroFormulario)[] = [
  'tipoPerfil',
  'nome',
  'email',
  'telefone',
  'senha',
  'aceiteTermos',
]

const STATUS_CONFLITO = 409

export function Cadastro() {
  const [parametros] = useSearchParams()
  const cadastrar = useCadastrar()
  const [mensagemErro, setMensagemErro] = useState<string | null>(null)
  const { control, handleSubmit, setError } = useForm<CadastroFormulario>({
    resolver: zodResolver(cadastroSchema),
    defaultValues: {
      tipoPerfil: parametros.get('perfil') === 'prestador' ? 'PRESTADOR' : 'CLIENTE',
      nome: '',
      email: '',
      telefone: '',
      senha: '',
      confirmacaoSenha: '',
      aceiteTermos: false,
    },
  })

  const aoEnviar = handleSubmit((dados) => {
    setMensagemErro(null)
    cadastrar.mutate(
      {
        nome: dados.nome,
        email: dados.email,
        senha: dados.senha,
        telefone: dados.telefone ? apenasDigitos(dados.telefone) : null,
        tipoPerfil: dados.tipoPerfil,
        aceiteTermos: dados.aceiteTermos,
      },
      {
        onError: (erro) => {
          const erroApi = interpretarErroApi(erro)
          if (erroApi.status === STATUS_CONFLITO) {
            setError('email', { type: 'api', message: erroApi.mensagem }, { shouldFocus: true })
            return
          }
          if (!aplicarErrosNosCampos(erroApi, setError, CAMPOS)) {
            setMensagemErro(erroApi.mensagem)
          }
        },
      },
    )
  })

  return (
    <FormularioAutenticacao
      titulo="Criar conta"
      subtitulo="Leva menos de um minuto."
      mensagemErro={mensagemErro}
      onSubmit={aoEnviar}
      rodape={{ texto: 'Já tem conta?', rotuloLink: 'Entrar', destino: '/entrar' }}
    >
      <Controller
        name="tipoPerfil"
        control={control}
        render={({ field, fieldState }) => (
          <SeletorPerfil
            name={field.name}
            valor={field.value}
            aoMudar={field.onChange}
            erro={fieldState.error?.message}
          />
        )}
      />
      <CampoTexto control={control} name="nome" label="Nome completo" autoComplete="name" />
      <CampoTexto control={control} name="email" label="E-mail" type="email" autoComplete="email" />
      <CampoTexto
        control={control}
        name="telefone"
        label="Telefone (opcional)"
        type="tel"
        autoComplete="tel"
        helperText="Com DDD. Usado para o contato nas solicitações."
      />
      <CampoSenha
        control={control}
        name="senha"
        label="Senha"
        autoComplete="new-password"
        helperText="Mínimo de 8 caracteres."
      />
      <CampoSenha
        control={control}
        name="confirmacaoSenha"
        label="Confirmar senha"
        autoComplete="new-password"
      />
      <CampoCheckbox control={control} name="aceiteTermos" label="Li e aceito os termos de uso." />
      <Button type="submit" size="large" fullWidth loading={cadastrar.isPending}>
        Criar conta
      </Button>
    </FormularioAutenticacao>
  )
}
