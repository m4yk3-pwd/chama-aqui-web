import { Button, InputAdornment } from '@mui/material'
import { zodResolver } from '@hookform/resolvers/zod'
import { Controller, useForm } from 'react-hook-form'
import { CampoTexto } from '../../../../shared/components/CampoTexto/CampoTexto'
import { Icon } from '../../../../theme'
import { SeletorCidade } from '../../../localizacao'
import { barraBuscaSchema, type BarraBuscaFormulario } from '../../schemas/barraBuscaSchema'
import { Formulario } from './BarraBuscaStyles'

interface BarraBuscaProps {
  valoresIniciais: BarraBuscaFormulario
  aoBuscar: (valores: BarraBuscaFormulario) => void
}

export function BarraBusca({ valoresIniciais, aoBuscar }: BarraBuscaProps) {
  const { control, handleSubmit } = useForm<BarraBuscaFormulario>({
    resolver: zodResolver(barraBuscaSchema),
    defaultValues: valoresIniciais,
  })

  return (
    <Formulario role="search" aria-label="Buscar profissionais" onSubmit={handleSubmit(aoBuscar)} noValidate>
      <CampoTexto
        control={control}
        name="termo"
        label="Qual serviço você precisa?"
        placeholder="Ex.: eletricista, diarista"
        slotProps={{
          input: {
            startAdornment: (
              <InputAdornment position="start">
                <Icon name="buscar" size="sm" color="textSecondary" />
              </InputAdornment>
            ),
          },
        }}
      />
      <Controller
        name="cidade"
        control={control}
        render={({ field }) => <SeletorCidade valor={field.value} aoMudar={field.onChange} />}
      />
      <Button type="submit" size="large">
        Buscar
      </Button>
    </Formulario>
  )
}
