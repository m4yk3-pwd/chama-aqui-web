import { styled } from '@mui/material/styles'

export const Container = styled('nav')(({ theme }) => ({
  display: 'flex',
  justifyContent: 'center',
  paddingBlock: theme.spacing(theme.space.md),
}))
