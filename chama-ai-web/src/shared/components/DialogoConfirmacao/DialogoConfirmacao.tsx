import { Button, Typography } from '@mui/material'
import { Dialogo } from '../Dialogo/Dialogo'

interface DialogoConfirmacaoProps {
  aberto: boolean
  titulo: string
  descricao: string
  subtitulo?: string
  rotuloConfirmar: string
  destrutivo?: boolean
  confirmando: boolean
  aoConfirmar: () => void
  aoFechar: () => void
}

export function DialogoConfirmacao({
  aberto,
  titulo,
  descricao,
  subtitulo,
  rotuloConfirmar,
  destrutivo = false,
  confirmando,
  aoConfirmar,
  aoFechar,
}: DialogoConfirmacaoProps) {
  return (
    <Dialogo
      aberto={aberto}
      titulo={titulo}
      subtitulo={subtitulo}
      fechamentoBloqueado={confirmando}
      aoFechar={aoFechar}
      acoes={
        <>
          <Button variant="outlined" onClick={aoFechar} disabled={confirmando}>
            Voltar
          </Button>
          <Button color={destrutivo ? 'error' : 'primary'} onClick={aoConfirmar} loading={confirmando}>
            {rotuloConfirmar}
          </Button>
        </>
      }
    >
      <Typography variant="body2">{descricao}</Typography>
    </Dialogo>
  )
}
