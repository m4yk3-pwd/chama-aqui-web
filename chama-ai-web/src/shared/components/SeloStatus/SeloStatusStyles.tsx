import { Chip } from '@mui/material'
import { styled, type Theme } from '@mui/material/styles'

export type TomStatus = keyof Theme['palette']['status']

export const Selo = styled(Chip, {
  shouldForwardProp: (propriedade) => propriedade !== 'tom',
})<{ tom: TomStatus }>(({ theme, tom }) => ({
  flexShrink: 0,
  backgroundColor: theme.palette.status[tom].bg,
  color: theme.palette.text.primary,
  '& .MuiChip-icon': {
    color: theme.palette.status[tom].main,
  },
}))
