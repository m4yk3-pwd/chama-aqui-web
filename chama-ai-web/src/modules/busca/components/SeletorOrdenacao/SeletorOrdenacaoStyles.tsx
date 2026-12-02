import { styled } from '@mui/material/styles'

export const Container = styled('div')(({ theme }) => ({
  flex: 1,
  minWidth: 0,
  [theme.breakpoints.up('sm')]: {
    flex: 'none',
    width: theme.sizes.filtrosWidth,
  },
}))
