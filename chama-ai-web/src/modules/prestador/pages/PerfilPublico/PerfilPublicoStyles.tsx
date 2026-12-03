import { Button } from '@mui/material'
import { styled } from '@mui/material/styles'

export const Pagina = styled('div')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(theme.space.md),
  width: '100%',
  maxWidth: theme.sizes.perfilWidth,
  margin: '0 auto',
  padding: theme.spacing(theme.space.md),
  [theme.breakpoints.up('md')]: {
    padding: theme.spacing(theme.space.lg),
  },
}))

export const BotaoVoltar = styled(Button)({
  alignSelf: 'flex-start',
})

export const BotaoSolicitar = styled(Button)(({ theme }) => ({
  flex: 1,
  [theme.breakpoints.up('sm')]: {
    flex: 'none',
  },
}))

export const AreaAbas = styled('div')(({ theme }) => ({
  borderBottom: `1px solid ${theme.palette.divider}`,
}))

export const PainelAba = styled('section')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(theme.space.md),
  paddingBottom: theme.spacing(theme.space.lg),
}))
