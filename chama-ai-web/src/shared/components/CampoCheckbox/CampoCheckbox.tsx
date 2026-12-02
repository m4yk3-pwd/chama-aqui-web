import type { ReactNode } from 'react'
import { Checkbox, FormControlLabel, FormHelperText } from '@mui/material'
import { Controller, type Control, type FieldValues, type Path } from 'react-hook-form'
import { Container } from './CampoCheckboxStyles'

interface CampoCheckboxProps<TEntrada extends FieldValues, TSaida extends FieldValues> {
  name: Path<TEntrada>
  control: Control<TEntrada, unknown, TSaida>
  label: ReactNode
}

export function CampoCheckbox<TEntrada extends FieldValues, TSaida extends FieldValues>({
  name,
  control,
  label,
}: CampoCheckboxProps<TEntrada, TSaida>) {
  const idErro = `${name}-erro`

  return (
    <Controller
      name={name}
      control={control}
      render={({ field: { ref, value, onChange, ...campo }, fieldState }) => (
        <Container>
          <FormControlLabel
            label={label}
            control={
              <Checkbox
                {...campo}
                checked={!!value}
                onChange={(evento) => onChange(evento.target.checked)}
                slotProps={{
                  input: {
                    ref,
                    'aria-invalid': !!fieldState.error,
                    'aria-describedby': fieldState.error ? idErro : undefined,
                  },
                }}
              />
            }
          />
          {fieldState.error && (
            <FormHelperText id={idErro} error>
              {fieldState.error.message}
            </FormHelperText>
          )}
        </Container>
      )}
    />
  )
}
