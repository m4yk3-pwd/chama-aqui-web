import type { FormEventHandler, ReactNode } from 'react'
import { Alert, Typography } from '@mui/material'
import { useLocation } from 'react-router'
import {
  Cabecalho,
  Formulario,
  LinkRodape,
  Rodape,
  Subtitulo,
} from './FormularioAutenticacaoStyles'

interface FormularioAutenticacaoProps {
  titulo: string
  subtitulo: string
  mensagemErro: string | null
  onSubmit: FormEventHandler<HTMLFormElement>
  rodape: { texto: string; rotuloLink: string; destino: string }
  children: ReactNode
}

export function FormularioAutenticacao({
  titulo,
  subtitulo,
  mensagemErro,
  onSubmit,
  rodape,
  children,
}: FormularioAutenticacaoProps) {
  const location = useLocation()

  return (
    <Formulario onSubmit={onSubmit} noValidate>
      <Cabecalho>
        <Typography variant="h2" component="h1">
          {titulo}
        </Typography>
        <Subtitulo>{subtitulo}</Subtitulo>
      </Cabecalho>

      {mensagemErro && <Alert severity="error">{mensagemErro}</Alert>}

      {children}

      <Rodape variant="body2">
        {rodape.texto}{' '}
        <LinkRodape to={rodape.destino} state={location.state}>
          {rodape.rotuloLink}
        </LinkRodape>
      </Rodape>
    </Formulario>
  )
}
