import { useState } from 'react'
import { Button } from '@mui/material'
import { useNotificacao } from '../../../../shared/hooks/useNotificacao'
import { Icon } from '../../../../theme'
import { useModerarConteudo } from '../../hooks/useModerarConteudo'
import type { AcaoConteudo, ConteudoModeravel } from '../../types'
import { DialogoModeracao } from '../DialogoModeracao/DialogoModeracao'

interface TextosModeracao {
  botao: string
  titulo: string
  descricao: string
  sucesso: string
}

const TEXTOS: Record<ConteudoModeravel, Record<AcaoConteudo, TextosModeracao>> = {
  PRESTADOR: {
    REMOVER: {
      botao: 'Remover perfil',
      titulo: 'Remover perfil do prestador?',
      descricao:
        'O perfil deixa de aparecer na busca e nos favoritos e não recebe novas solicitações. A conta continua ativa: para bloquear o acesso, suspenda a conta em Usuários. Dá para restaurar depois pelo histórico de moderação.',
      sucesso: 'Perfil removido da plataforma.',
    },
    RESTAURAR: {
      botao: 'Restaurar perfil',
      titulo: 'Restaurar perfil do prestador?',
      descricao: 'O perfil volta a aparecer na busca e pode receber novas solicitações.',
      sucesso: 'Perfil restaurado.',
    },
  },
  AVALIACAO: {
    REMOVER: {
      botao: 'Remover avaliação',
      titulo: 'Remover avaliação?',
      descricao:
        'A avaliação deixa de aparecer no perfil e de contar na nota média do prestador. Dá para restaurar depois pelo histórico de moderação.',
      sucesso: 'Avaliação removida.',
    },
    RESTAURAR: {
      botao: 'Restaurar avaliação',
      titulo: 'Restaurar avaliação?',
      descricao: 'A avaliação volta a aparecer no perfil e a contar na nota média do prestador.',
      sucesso: 'Avaliação restaurada.',
    },
  },
}

interface BotaoModeracaoProps {
  conteudo: ConteudoModeravel
  id: string
  acao: AcaoConteudo
  descricaoAlvo: string
}

export function BotaoModeracao({ conteudo, id, acao, descricaoAlvo }: BotaoModeracaoProps) {
  const { notificar } = useNotificacao()
  const moderar = useModerarConteudo()
  const [aberto, setAberto] = useState(false)
  const [versaoDialogo, setVersaoDialogo] = useState(0)
  const textos = TEXTOS[conteudo][acao]
  const remocao = acao === 'REMOVER'

  const abrir = () => {
    setVersaoDialogo((versao) => versao + 1)
    setAberto(true)
  }

  const confirmar = async (motivo: string | null) => {
    await moderar.mutateAsync({ conteudo, id, acao, motivo })
    setAberto(false)
    notificar({ mensagem: textos.sucesso })
  }

  return (
    <>
      <Button
        variant="outlined"
        size="small"
        color={remocao ? 'error' : 'primary'}
        onClick={abrir}
        startIcon={<Icon name={remocao ? 'excluir' : 'restaurar'} size="sm" />}
      >
        {textos.botao}
      </Button>
      <DialogoModeracao
        key={versaoDialogo}
        aberto={aberto}
        titulo={textos.titulo}
        subtitulo={descricaoAlvo}
        descricao={textos.descricao}
        rotuloConfirmar={textos.botao}
        destrutivo={remocao}
        enviando={moderar.isPending}
        aoConfirmar={confirmar}
        aoFechar={() => setAberto(false)}
      />
    </>
  )
}
