import { IconButton } from '@mui/material'
import { styled } from '@mui/material/styles'

export const Botao = styled(IconButton, {
  shouldForwardProp: (propriedade) => propriedade !== 'favoritado',
})<{ favoritado: boolean }>(({ theme, favoritado }) => ({
  color: favoritado ? theme.palette.primary.main : theme.palette.text.secondary,
  '& svg': {
    fill: favoritado ? theme.palette.primary.main : 'none',
    transition: theme.transitions.create(['fill', 'transform'], {
      duration: theme.transitions.duration.shorter,
    }),
  },
  '&:active svg': {
    transform: 'scale(0.85)',
  },
}))
