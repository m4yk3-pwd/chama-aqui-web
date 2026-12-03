import { Typography } from '@mui/material'
import { styled } from '@mui/material/styles'

export const Campos = styled('div')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(theme.space.lg),
}))

export const Bloco = styled('div')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(theme.space.xs),
}))

export const RotuloBloco = styled(Typography)(({ theme }) => ({
  color: theme.palette.text.primary,
}))

export const DescricaoBloco = styled(Typography)(({ theme }) => ({
  color: theme.palette.text.secondary,
}))

export const ListaCategorias = styled('ul')(({ theme }) => ({
  listStyle: 'none',
  margin: 0,
  padding: 0,
  display: 'flex',
  flexWrap: 'wrap',
  gap: theme.spacing(theme.space.xs),
}))

export const Erro = styled(Typography)(({ theme }) => ({
  color: theme.palette.error.main,
}))

export const SituacaoLocalizacao = styled(Typography)(({ theme }) => ({
  display: 'inline-flex',
  alignItems: 'center',
  gap: theme.spacing(theme.space.xxs),
  color: theme.palette.text.secondary,
}))

export const AcoesLocalizacao = styled('div')(({ theme }) => ({
  display: 'flex',
  flexWrap: 'wrap',
  gap: theme.spacing(theme.space.xs),
}))

export const CampoRaio = styled('div')(({ theme }) => ({
  marginTop: theme.spacing(theme.space.xs),
  [theme.breakpoints.up('sm')]: {
    maxWidth: theme.sizes.formularioWidth,
  },
}))
