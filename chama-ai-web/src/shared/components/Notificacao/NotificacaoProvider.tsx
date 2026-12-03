import { useCallback, useMemo, useRef, useState, type ReactNode } from 'react'
import { Snackbar, type AlertColor, type SnackbarCloseReason } from '@mui/material'
import {
  NotificacaoContext,
  type ContextoNotificacao,
  type Notificacao,
  type TipoNotificacao,
} from '../../hooks/useNotificacao'
import { Aviso } from './NotificacaoStyles'

const DURACAO_MS = 5000

const SEVERIDADE: Record<TipoNotificacao, AlertColor> = {
  sucesso: 'success',
  erro: 'error',
  aviso: 'warning',
  informacao: 'info',
}

interface NotificacaoNaFila extends Required<Notificacao> {
  chave: number
}

interface NotificacaoProviderProps {
  children: ReactNode
}

export function NotificacaoProvider({ children }: NotificacaoProviderProps) {
  const [fila, setFila] = useState<NotificacaoNaFila[]>([])
  const [chaveDispensada, setChaveDispensada] = useState<number | null>(null)
  const proximaChave = useRef(0)
  const atual = fila[0]

  const notificar = useCallback(({ mensagem, tipo = 'sucesso' }: Notificacao) => {
    proximaChave.current += 1
    const chave = proximaChave.current
    setFila((anterior) => [...anterior, { mensagem, tipo, chave }])
  }, [])

  const fechar = (motivo?: SnackbarCloseReason) => {
    if (motivo === 'clickaway' || !atual) {
      return
    }
    setChaveDispensada(atual.chave)
  }

  const aoSair = () => setFila((anterior) => anterior.slice(1))

  const contexto = useMemo<ContextoNotificacao>(() => ({ notificar }), [notificar])

  return (
    <NotificacaoContext value={contexto}>
      {children}
      <Snackbar
        key={atual?.chave}
        open={!!atual && atual.chave !== chaveDispensada}
        autoHideDuration={DURACAO_MS}
        onClose={(_evento, motivo) => fechar(motivo)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        slotProps={{ transition: { onExited: aoSair } }}
      >
        {atual && (
          <Aviso severity={SEVERIDADE[atual.tipo]} variant="filled" onClose={() => fechar()}>
            {atual.mensagem}
          </Aviso>
        )}
      </Snackbar>
    </NotificacaoContext>
  )
}
