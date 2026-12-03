import { useState } from 'react'
import { Button } from '@mui/material'
import { useNavigate } from 'react-router'
import { interpretarErroApi } from '../../../../shared/api/erroApi'
import { DialogoConfirmacao } from '../../../../shared/components/DialogoConfirmacao/DialogoConfirmacao'
import { EstadoErro } from '../../../../shared/components/EstadoErro/EstadoErro'
import { IndicadorCarregando } from '../../../../shared/components/IndicadorCarregando/IndicadorCarregando'
import { useNotificacao } from '../../../../shared/hooks/useNotificacao'
import { formatarData } from '../../../../shared/utils/formatacao'
import { Icon } from '../../../../theme'
import { useAuth } from '../../../auth'
import { FormularioDadosConta } from '../../components/FormularioDadosConta/FormularioDadosConta'
import { FormularioSenha } from '../../components/FormularioSenha/FormularioSenha'
import { FotoConta } from '../../components/FotoConta/FotoConta'
import { SecaoConta } from '../../components/SecaoConta/SecaoConta'
import { useAlterarSenha } from '../../hooks/useAlterarSenha'
import { useAtualizarMinhaConta } from '../../hooks/useAtualizarMinhaConta'
import { useEnviarFoto } from '../../hooks/useEnviarFoto'
import { useExcluirConta } from '../../hooks/useExcluirConta'
import { useMinhaConta } from '../../hooks/useMinhaConta'
import { useRemoverFoto } from '../../hooks/useRemoverFoto'
import { fotoSchema } from '../../schemas/fotoSchema'
import type { AlteracaoSenhaRequest, AtualizacaoContaRequest } from '../../types'
import { AreaExclusao, Pagina, Titulo } from './MinhaContaStyles'

type Confirmacao = 'removerFoto' | 'excluirConta'

const AVISO_EXCLUSAO_PRESTADOR = ' Seu perfil profissional deixa de aparecer nas buscas.'

export function MinhaConta() {
  const { usuario, sair } = useAuth()
  const { notificar } = useNotificacao()
  const navigate = useNavigate()
  const minhaConta = useMinhaConta()
  const atualizarConta = useAtualizarMinhaConta()
  const alterarSenha = useAlterarSenha()
  const enviarFoto = useEnviarFoto()
  const removerFoto = useRemoverFoto()
  const excluirConta = useExcluirConta()
  const [confirmacao, setConfirmacao] = useState<Confirmacao | null>(null)

  const notificarErro = (erro: unknown) =>
    notificar({ mensagem: interpretarErroApi(erro).mensagem, tipo: 'erro' })

  const salvarDados = async (dados: AtualizacaoContaRequest) => {
    await atualizarConta.mutateAsync(dados)
    notificar({ mensagem: 'Dados atualizados.' })
  }

  const trocarSenha = async (dados: AlteracaoSenhaRequest) => {
    await alterarSenha.mutateAsync(dados)
    notificar({ mensagem: 'Senha alterada.' })
  }

  const aoSelecionarFoto = (arquivo: File) => {
    const validacao = fotoSchema.safeParse(arquivo)
    if (!validacao.success) {
      notificar({ mensagem: validacao.error.issues[0].message, tipo: 'erro' })
      return
    }
    enviarFoto.mutate(arquivo, {
      onSuccess: () => notificar({ mensagem: 'Foto atualizada.' }),
      onError: notificarErro,
    })
  }

  const confirmarRemocaoFoto = () =>
    removerFoto.mutate(undefined, {
      onSuccess: () => notificar({ mensagem: 'Foto removida.' }),
      onError: notificarErro,
      onSettled: () => setConfirmacao(null),
    })

  const confirmarExclusao = async () => {
    try {
      await excluirConta.mutateAsync()
    } catch (erro) {
      setConfirmacao(null)
      notificarErro(erro)
      return
    }
    navigate('/', { replace: true })
    await sair()
    notificar({ mensagem: 'Sua conta foi excluída.' })
  }

  const conteudo = () => {
    if (minhaConta.isPending) {
      return <IndicadorCarregando rotulo="Carregando sua conta" />
    }

    if (minhaConta.isError) {
      return <EstadoErro erro={minhaConta.error} aoTentarNovamente={() => minhaConta.refetch()} />
    }

    const conta = minhaConta.data

    return (
      <>
        <SecaoConta titulo="Foto">
          <FotoConta
            nome={conta.nome}
            fotoUrl={conta.fotoUrl}
            detalhe={`No ChamaAqui desde ${formatarData(conta.criadoEm)}`}
            enviando={enviarFoto.isPending}
            removendo={removerFoto.isPending}
            aoSelecionarArquivo={aoSelecionarFoto}
            aoRemover={() => setConfirmacao('removerFoto')}
          />
        </SecaoConta>

        <SecaoConta titulo="Dados pessoais">
          <FormularioDadosConta
            key={conta.id}
            conta={conta}
            salvando={atualizarConta.isPending}
            aoSalvar={salvarDados}
          />
        </SecaoConta>

        <SecaoConta titulo="Senha" descricao="Para trocar, confirme a senha que você usa hoje.">
          <FormularioSenha salvando={alterarSenha.isPending} aoSalvar={trocarSenha} />
        </SecaoConta>

        <SecaoConta
          titulo="Excluir conta"
          descricao="Seus dados pessoais são apagados. Pedidos e avaliações já feitos ficam anônimos."
          perigo
        >
          <AreaExclusao>
            <Button
              variant="outlined"
              color="error"
              onClick={() => setConfirmacao('excluirConta')}
              startIcon={<Icon name="excluir" size="sm" />}
            >
              Excluir minha conta
            </Button>
          </AreaExclusao>
        </SecaoConta>
      </>
    )
  }

  return (
    <Pagina>
      <Titulo variant="h2" component="h1">
        Minha conta
      </Titulo>

      {conteudo()}

      <DialogoConfirmacao
        aberto={confirmacao === 'removerFoto'}
        titulo="Remover foto?"
        descricao="Suas iniciais aparecem no lugar da foto. Você pode enviar outra quando quiser."
        rotuloConfirmar="Remover foto"
        destrutivo
        confirmando={removerFoto.isPending}
        aoConfirmar={confirmarRemocaoFoto}
        aoFechar={() => setConfirmacao(null)}
      />

      <DialogoConfirmacao
        aberto={confirmacao === 'excluirConta'}
        titulo="Excluir sua conta?"
        descricao={`Essa ação não pode ser desfeita. Seus dados pessoais são apagados e você sai da conta.${
          usuario?.perfil === 'PRESTADOR' ? AVISO_EXCLUSAO_PRESTADOR : ''
        }`}
        rotuloConfirmar="Excluir conta"
        destrutivo
        confirmando={excluirConta.isPending}
        aoConfirmar={confirmarExclusao}
        aoFechar={() => setConfirmacao(null)}
      />
    </Pagina>
  )
}
