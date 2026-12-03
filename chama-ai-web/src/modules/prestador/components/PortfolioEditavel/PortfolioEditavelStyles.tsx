import { Typography } from '@mui/material'
import { styled } from '@mui/material/styles'

export const Grade = styled('ul')(({ theme }) => ({
  listStyle: 'none',
  margin: 0,
  padding: 0,
  display: 'grid',
  gridTemplateColumns: 'repeat(2, 1fr)',
  gap: theme.spacing(theme.space.sm),
  [theme.breakpoints.up('sm')]: {
    gridTemplateColumns: `repeat(auto-fill, minmax(${theme.sizes.fotoGaleriaMinWidth}px, 1fr))`,
  },
}))

export const Item = styled('li')(({ theme }) => ({
  position: 'relative',
  overflow: 'hidden',
  aspectRatio: '1',
  borderRadius: theme.radius.lg,
  backgroundColor: theme.palette.background.subtle,
}))

export const Foto = styled('img')({
  display: 'block',
  width: '100%',
  height: '100%',
  objectFit: 'cover',
})

export const BotaoRemover = styled('div')(({ theme }) => ({
  position: 'absolute',
  top: theme.spacing(theme.space.xs),
  right: theme.spacing(theme.space.xs),
  borderRadius: theme.radius.pill,
  backgroundColor: theme.palette.background.paper,
  boxShadow: theme.elevation.md,
}))

export const Vazio = styled(Typography)(({ theme }) => ({
  padding: theme.spacing(theme.space.md),
  borderRadius: theme.radius.lg,
  backgroundColor: theme.palette.background.subtle,
  color: theme.palette.text.secondary,
}))

export const Acoes = styled('div')(({ theme }) => ({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: theme.spacing(theme.space.sm),
}))

export const Dica = styled(Typography)(({ theme }) => ({
  color: theme.palette.text.secondary,
}))
