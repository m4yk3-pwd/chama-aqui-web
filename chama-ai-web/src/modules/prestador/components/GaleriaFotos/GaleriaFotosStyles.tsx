import { styled } from '@mui/material/styles'

export const Lista = styled('ul')(({ theme }) => ({
  listStyle: 'none',
  margin: 0,
  padding: 0,
  display: 'grid',
  gridTemplateColumns: `repeat(auto-fill, minmax(${theme.sizes.fotoGaleriaMinWidth}px, 1fr))`,
  gap: theme.spacing(theme.space.sm),
}))

export const Item = styled('li')(({ theme }) => ({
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
