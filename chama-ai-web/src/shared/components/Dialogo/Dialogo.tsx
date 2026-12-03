import { useId, type FormEventHandler, type ReactNode } from 'react'
import { Dialog, IconButton, useMediaQuery } from '@mui/material'
import { useTheme } from '@mui/material/styles'
import { Icon } from '../../../theme'
import { Acoes, Cabecalho, Conteudo, Formulario, Subtitulo, Titulo, Titulos } from './DialogoStyles'

interface DialogoProps {
  aberto: boolean
  titulo: string
  subtitulo?: ReactNode
  acoes: ReactNode
  children: ReactNode
  fechamentoBloqueado?: boolean
  aoEnviar?: FormEventHandler<HTMLFormElement>
  aoFechar: () => void
}

export function Dialogo({
  aberto,
  titulo,
  subtitulo,
  acoes,
  children,
  fechamentoBloqueado = false,
  aoEnviar,
  aoFechar,
}: DialogoProps) {
  const theme = useTheme()
  const telaCheia = useMediaQuery(theme.breakpoints.down('sm'))
  const idTitulo = useId()

  const fechar = () => {
    if (!fechamentoBloqueado) {
      aoFechar()
    }
  }

  const corpo = (
    <>
      <Conteudo>{children}</Conteudo>
      <Acoes>{acoes}</Acoes>
    </>
  )

  return (
    <Dialog
      open={aberto}
      onClose={fechar}
      fullScreen={telaCheia}
      fullWidth
      maxWidth="sm"
      aria-labelledby={idTitulo}
    >
      <Cabecalho>
        <Titulos>
          <Titulo variant="h3" component="h2" id={idTitulo}>
            {titulo}
          </Titulo>
          {subtitulo && <Subtitulo variant="body2">{subtitulo}</Subtitulo>}
        </Titulos>
        <IconButton onClick={fechar} disabled={fechamentoBloqueado} aria-label="Fechar">
          <Icon name="fechar" />
        </IconButton>
      </Cabecalho>
      {aoEnviar ? (
        <Formulario onSubmit={aoEnviar} noValidate>
          {corpo}
        </Formulario>
      ) : (
        corpo
      )}
    </Dialog>
  )
}
