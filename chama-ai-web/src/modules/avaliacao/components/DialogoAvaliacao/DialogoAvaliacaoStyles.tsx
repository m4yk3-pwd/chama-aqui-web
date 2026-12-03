import { Rating, Typography } from '@mui/material'
import { styled } from '@mui/material/styles'

export const CampoNota = styled('fieldset')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  gap: theme.spacing(theme.space.xs),
  margin: 0,
  padding: 0,
  border: 'none',
}))

export const Legenda = styled('legend')(({ theme }) => ({
  ...theme.typography.subtitle1,
  padding: 0,
  marginBottom: theme.spacing(theme.space.xs),
  color: theme.palette.text.primary,
}))

export const LinhaNota = styled('div')(({ theme }) => ({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: theme.spacing(theme.space.sm),
}))

export const Estrelas = styled(Rating)(({ theme }) => ({
  gap: theme.spacing(theme.space.xxs),
  '& .MuiRating-iconFilled': {
    color: theme.palette.accent.dark,
    fill: theme.palette.accent.main,
  },
  '& .MuiRating-iconEmpty': {
    color: theme.palette.text.disabled,
  },
  '& .MuiRating-icon svg': {
    fill: 'inherit',
  },
}))

export const DescricaoNota = styled(Typography)(({ theme }) => ({
  color: theme.palette.text.secondary,
}))

export const ErroNota = styled(Typography)(({ theme }) => ({
  color: theme.palette.error.main,
}))
