import { useState, type ChangeEvent } from 'react'
import { Button, InputAdornment, TextField } from '@mui/material'
import { useSearchParams } from 'react-router'
import { AvatarIniciais } from '../../../../shared/components/AvatarIniciais/AvatarIniciais'
import { DialogoConfirmacao } from '../../../../shared/components/DialogoConfirmacao/DialogoConfirmacao'
import { EstadoErro } from '../../../../shared/components/EstadoErro/EstadoErro'
import { EstadoVazio } from '../../../../shared/components/EstadoVazio/EstadoVazio'
import { IndicadorCarregando } from '../../../../shared/components/IndicadorCarregando/IndicadorCarregando'
import { Paginacao } from '../../../../shared/components/Paginacao/Paginacao'
import { PainelAbas } from '../../../../shared/components/PainelAbas/PainelAbas'
import { SeloStatus, type TomStatus } from '../../../../shared/components/SeloStatus/SeloStatus'
import { useAbaPaginada } from '../../../../shared/hooks/useAbaPaginada'
import { useNotificacao } from '../../../../shared/hooks/useNotificacao'
import { useValorComAtraso } from '../../../../shared/hooks/useValorComAtraso'
import { interpretarErroApi } from '../../../../shared/api/erroApi'
import { formatarData, formatarTelefone } from '../../../../shared/utils/formatacao'
import { Icon, type IconName } from '../../../../theme'
import { useAuth } from '../../../auth'
import { CardGestao } from '../../components/CardGestao/CardGestao'
import { useAlterarStatusUsuario } from '../../hooks/useAlterarStatusUsuario'
import { useUsuariosGerenciados } from '../../hooks/useUsuariosGerenciados'
import { ROTULO_STATUS_CONTA, type StatusConta, type UsuarioGerenciado } from '../../types'
import { Conteudo, Detalhe, Lista } from './GestaoUsuariosStyles'

const ABAS = [
  { valor: 'todas', status: null, rotulo: 'Todas' },
  { valor: 'ativas', status: 'ATIVA', rotulo: 'Ativas' },
  { valor: 'suspensas', status: 'SUSPENSA', rotulo: 'Suspensas' },
  { valor: 'excluidas', status: 'EXCLUIDA', rotulo: 'Excluídas' },
] as const satisfies readonly { valor: string; status: StatusConta | null; rotulo: string }[]

const APARENCIA_STATUS: Record<StatusConta, { tom: TomStatus; icone: IconName }> = {
  ATIVA: { tom: 'concluida', icone: 'check' },
  SUSPENSA: { tom: 'recusada', icone: 'suspender' },
  EXCLUIDA: { tom: 'cancelada', icone: 'fechar' },
}

const PARAMETRO_TERMO = 'termo'
const PARAMETRO_PAGINA = 'pagina'
const ATRASO_BUSCA_MS = 400
const TAMANHO_MAXIMO_TERMO = 100

interface AlteracaoAtiva {
  usuario: UsuarioGerenciado
  suspender: boolean
  aberto: boolean
}

export function GestaoUsuarios() {
  const { usuario: sessao } = useAuth()
  const { notificar } = useNotificacao()
  const [parametros, setParametros] = useSearchParams()
  const { aba, pagina, mudarAba, mudarPagina } = useAbaPaginada(ABAS)
  const termo = parametros.get(PARAMETRO_TERMO) ?? ''
  const termoBuscado = useValorComAtraso(termo.trim(), ATRASO_BUSCA_MS)
  const usuarios = useUsuariosGerenciados({ termo: termoBuscado || null, status: aba.status }, pagina)
  const alterarStatus = useAlterarStatusUsuario()
  const [alteracao, setAlteracao] = useState<AlteracaoAtiva | null>(null)

  const mudarTermo = (evento: ChangeEvent<HTMLInputElement>) => {
    const novosParametros = new URLSearchParams(parametros)
    novosParametros.delete(PARAMETRO_PAGINA)
    if (evento.target.value) {
      novosParametros.set(PARAMETRO_TERMO, evento.target.value)
    } else {
      novosParametros.delete(PARAMETRO_TERMO)
    }
    setParametros(novosParametros, { replace: true })
  }

  const fecharAlteracao = () => setAlteracao((atual) => atual && { ...atual, aberto: false })

  const confirmarAlteracao = () => {
    if (!alteracao) {
      return
    }
    const { usuario, suspender } = alteracao
    alterarStatus.mutate(
      { id: usuario.id, suspender },
      {
        onSuccess: () => {
          fecharAlteracao()
          notificar({ mensagem: suspender ? `Conta de ${usuario.nome} suspensa.` : `Conta de ${usuario.nome} reativada.` })
        },
        onError: (erro) => notificar({ mensagem: interpretarErroApi(erro).mensagem, tipo: 'erro' }),
      },
    )
  }

  const acoesDoUsuario = (usuario: UsuarioGerenciado) => {
    if (usuario.id === sessao?.id) {
      return null
    }
    if (usuario.status === 'ATIVA') {
      return (
        <Button
          variant="outlined"
          size="small"
          color="error"
          onClick={() => setAlteracao({ usuario, suspender: true, aberto: true })}
          startIcon={<Icon name="suspender" size="sm" />}
        >
          Suspender conta
        </Button>
      )
    }
    if (usuario.status === 'SUSPENSA') {
      return (
        <Button
          variant="outlined"
          size="small"
          onClick={() => setAlteracao({ usuario, suspender: false, aberto: true })}
          startIcon={<Icon name="reativar" size="sm" />}
        >
          Reativar conta
        </Button>
      )
    }
    return null
  }

  const conteudo = () => {
    if (usuarios.isPending) {
      return <IndicadorCarregando rotulo="Carregando usuários" />
    }

    if (usuarios.isError) {
      return <EstadoErro erro={usuarios.error} aoTentarNovamente={() => usuarios.refetch()} />
    }

    if (usuarios.data.content.length === 0) {
      return (
        <EstadoVazio
          icone="usuarios"
          titulo="Nenhum usuário encontrado"
          descricao={termoBuscado ? 'Confira o nome ou o e-mail digitado, ou tente outra aba.' : undefined}
        />
      )
    }

    return (
      <>
        <Lista>
          {usuarios.data.content.map((usuario) => {
            const aparencia = APARENCIA_STATUS[usuario.status]
            return (
              <li key={usuario.id}>
                <CardGestao
                  midia={<AvatarIniciais nome={usuario.nome} fotoUrl={usuario.fotoUrl} />}
                  titulo={usuario.id === sessao?.id ? `${usuario.nome} (você)` : usuario.nome}
                  subtitulo={usuario.email}
                  selo={
                    <SeloStatus
                      tom={aparencia.tom}
                      icone={aparencia.icone}
                      rotulo={ROTULO_STATUS_CONTA[usuario.status]}
                    />
                  }
                  acoes={acoesDoUsuario(usuario)}
                >
                  {usuario.telefone && (
                    <Detalhe>
                      <Icon name="telefone" size="sm" />
                      {formatarTelefone(usuario.telefone)}
                    </Detalhe>
                  )}
                  <Detalhe>
                    <Icon name="agenda" size="sm" />
                    Conta criada em {formatarData(usuario.criadoEm)}
                  </Detalhe>
                </CardGestao>
              </li>
            )
          })}
        </Lista>
        <Paginacao
          pagina={usuarios.data.page.number}
          totalPaginas={usuarios.data.page.totalPages}
          aoMudar={mudarPagina}
        />
      </>
    )
  }

  return (
    <Conteudo>
      <TextField
        type="search"
        label="Buscar por nome ou e-mail"
        value={termo}
        onChange={mudarTermo}
        slotProps={{
          htmlInput: { maxLength: TAMANHO_MAXIMO_TERMO },
          input: {
            startAdornment: (
              <InputAdornment position="start">
                <Icon name="buscar" size="sm" />
              </InputAdornment>
            ),
          },
        }}
      />

      <PainelAbas
        abas={ABAS}
        valor={aba.valor}
        rotulo="Situação das contas"
        buscando={usuarios.isFetching}
        esmaecido={usuarios.isPlaceholderData}
        aoMudar={mudarAba}
      >
        {conteudo()}
      </PainelAbas>

      {alteracao && (
        <DialogoConfirmacao
          key={`${alteracao.usuario.id}-${alteracao.suspender}`}
          aberto={alteracao.aberto}
          titulo={alteracao.suspender ? 'Suspender conta?' : 'Reativar conta?'}
          subtitulo={`${alteracao.usuario.nome} · ${alteracao.usuario.email}`}
          descricao={
            alteracao.suspender
              ? 'A pessoa não consegue mais entrar na plataforma e, se for prestador, o perfil some das buscas. Dá para reativar a conta depois.'
              : 'A pessoa volta a entrar na plataforma e, se for prestador, o perfil volta a aparecer nas buscas.'
          }
          rotuloConfirmar={alteracao.suspender ? 'Suspender conta' : 'Reativar conta'}
          destrutivo={alteracao.suspender}
          confirmando={alterarStatus.isPending}
          aoConfirmar={confirmarAlteracao}
          aoFechar={fecharAlteracao}
        />
      )}
    </Conteudo>
  )
}
