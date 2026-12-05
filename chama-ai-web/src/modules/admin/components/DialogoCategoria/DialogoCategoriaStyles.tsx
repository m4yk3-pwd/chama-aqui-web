import { styled } from '@mui/material/styles'

export const LinhaIcone = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(theme.space.sm),
  '& > :first-of-type': {
    flex: 1,
  },
}))
