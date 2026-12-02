import { TextField, type TextFieldProps } from '@mui/material'
import { Controller, type Control, type FieldValues, type Path } from 'react-hook-form'

export type CampoTextoProps<TEntrada extends FieldValues, TSaida extends FieldValues> = Omit<
  TextFieldProps,
  'name' | 'value' | 'defaultValue' | 'onChange' | 'onBlur' | 'error'
> & {
  name: Path<TEntrada>
  control: Control<TEntrada, unknown, TSaida>
}

export function CampoTexto<TEntrada extends FieldValues, TSaida extends FieldValues>({
  name,
  control,
  helperText,
  ...props
}: CampoTextoProps<TEntrada, TSaida>) {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field: { ref, ...campo }, fieldState }) => (
        <TextField
          {...props}
          {...campo}
          inputRef={ref}
          error={!!fieldState.error}
          helperText={fieldState.error?.message ?? helperText}
        />
      )}
    />
  )
}
