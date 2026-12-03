import { TextField } from '@mui/material'
import { Controller, useFieldArray } from 'react-hook-form'
import { CampoTexto } from '../../../../shared/components/CampoTexto/CampoTexto'
import { useFormularioPerfil } from '../../hooks/useFormularioPerfil'
import { LIMITES_PERFIL, NOVA_DISPONIBILIDADE } from '../../schemas/perfilPrestadorSchema'
import { DIAS_SEMANA, ROTULO_DIA_SEMANA } from '../../types'
import { ItemEditavel } from '../ItemEditavel/ItemEditavel'
import { ListaEditavel } from '../ListaEditavel/ListaEditavel'
import { LinhaHorario } from './CamposDisponibilidadeStyles'

export function CamposDisponibilidade() {
  const { control, getValues, formState } = useFormularioPerfil()
  const { fields, append, remove } = useFieldArray({ control, name: 'disponibilidades' })

  const adicionar = () => {
    const ultima = getValues('disponibilidades').at(-1)
    const proximoDia = ultima ? DIAS_SEMANA[(DIAS_SEMANA.indexOf(ultima.dia) + 1) % DIAS_SEMANA.length] : null
    append(
      ultima && proximoDia
        ? { dia: proximoDia, horaInicio: ultima.horaInicio, horaFim: ultima.horaFim }
        : NOVA_DISPONIBILIDADE,
    )
  }

  return (
    <ListaEditavel
      rotulo="Dias e horários de atendimento"
      quantidade={fields.length}
      maximo={LIMITES_PERFIL.disponibilidades}
      rotuloAdicionar="Adicionar horário"
      aoAdicionar={adicionar}
      vazio="Nenhum horário informado. Clientes que filtram por dia e horário não vão encontrar você."
      erro={formState.errors.disponibilidades?.message ?? formState.errors.disponibilidades?.root?.message}
    >
      {fields.map((campo, indice) => (
        <ItemEditavel
          key={campo.id}
          titulo={`Horário ${indice + 1}`}
          rotuloRemover={`Remover horário ${indice + 1}`}
          aoRemover={() => remove(indice)}
        >
          <LinhaHorario>
            <Controller
              name={`disponibilidades.${indice}.dia`}
              control={control}
              render={({ field: { ref, ...campoDia }, fieldState }) => (
                <TextField
                  {...campoDia}
                  inputRef={ref}
                  select
                  label="Dia"
                  error={!!fieldState.error}
                  helperText={fieldState.error?.message}
                  slotProps={{ select: { native: true }, inputLabel: { shrink: true } }}
                >
                  {DIAS_SEMANA.map((dia) => (
                    <option key={dia} value={dia}>
                      {ROTULO_DIA_SEMANA[dia]}
                    </option>
                  ))}
                </TextField>
              )}
            />
            <CampoTexto
              control={control}
              name={`disponibilidades.${indice}.horaInicio`}
              label="Das"
              type="time"
              slotProps={{ inputLabel: { shrink: true } }}
            />
            <CampoTexto
              control={control}
              name={`disponibilidades.${indice}.horaFim`}
              label="Até"
              type="time"
              slotProps={{ inputLabel: { shrink: true } }}
            />
          </LinhaHorario>
        </ItemEditavel>
      ))}
    </ListaEditavel>
  )
}
