import { styled } from '@mui/material/styles'

export const Lista = styled('ul')(({ theme }) => ({
  listStyle: 'none',
  margin: 0,
  padding: 0,
  display: 'grid',
  gridTemplateColumns: `repeat(auto-fill, minmax(min(100%, ${theme.sizes.cardPrestadorMinWidth}px), 1fr))`,
  gap: theme.spacing(theme.space.md),
}))

export const Item = styled('li')({
  minWidth: 0,
})
