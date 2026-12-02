import { styled } from '@mui/material/styles'

export const Container = styled('div')(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: `${theme.sizes.campoUfWidth}px 1fr`,
  gap: theme.spacing(theme.space.xs),
  alignItems: 'start',
  width: '100%',
}))
