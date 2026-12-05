import { styled } from '@mui/material/styles'

export const AreaAbas = styled('div')(({ theme }) => ({
  borderBottom: `1px solid ${theme.palette.divider}`,
}))

export const PainelAba = styled('section', {
  shouldForwardProp: (propriedade) => propriedade !== 'carregando',
})<{ carregando: boolean }>(({ theme, carregando }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(theme.space.md),
  opacity: carregando ? theme.palette.action.disabledOpacity : 1,
  transition: theme.transitions.create('opacity'),
}))
