import { useState } from 'react'
import { IconButton, InputAdornment } from '@mui/material'
import type { FieldValues } from 'react-hook-form'
import {
  CampoTexto,
  type CampoTextoProps,
} from '../../../../shared/components/CampoTexto/CampoTexto'
import { Icon } from '../../../../theme'

export function CampoSenha<TEntrada extends FieldValues, TSaida extends FieldValues>(
  props: Omit<CampoTextoProps<TEntrada, TSaida>, 'type' | 'slotProps'>,
) {
  const [visivel, setVisivel] = useState(false)

  return (
    <CampoTexto
      {...props}
      type={visivel ? 'text' : 'password'}
      slotProps={{
        input: {
          endAdornment: (
            <InputAdornment position="end">
              <IconButton
                edge="end"
                aria-label={visivel ? 'Ocultar senha' : 'Mostrar senha'}
                aria-pressed={visivel}
                onClick={() => setVisivel((atual) => !atual)}
              >
                <Icon name={visivel ? 'olhoFechado' : 'olho'} />
              </IconButton>
            </InputAdornment>
          ),
        },
      }}
    />
  )
}
