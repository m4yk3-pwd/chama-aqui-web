import { styled } from '@mui/material/styles'

export const Lista = styled('ul')(({ theme }) => ({
  listStyle: 'none',
  margin: 0,
  padding: 0,
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(theme.space.xs),
}))

export const Item = styled('li')(({ theme }) => ({
  ...theme.typography.body2,
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(theme.space.xs),
  color: theme.palette.text.primary,
  minWidth: 0,
}))

export const LinkContato = styled('a')(({ theme }) => ({
  display: 'inline-flex',
  alignItems: 'center',
  gap: theme.spacing(theme.space.xs),
  minWidth: 0,
  color: theme.palette.primary.main,
  textDecoration: 'none',
  '&:hover, &:focus-visible': {
    textDecoration: 'underline',
  },
}))

export const TipoContato = styled('span')(({ theme }) => ({
  fontWeight: theme.fontWeights.semibold,
  color: theme.palette.text.primary,
}))

export const TextoContato = styled('span')({
  overflowWrap: 'anywhere',
})
