import { Controller } from 'react-hook-form'
import { CampoTexto } from '../../../../shared/components/CampoTexto/CampoTexto'
import { SeletorCidade, type CidadeSelecionada } from '../../../localizacao'
import { useFormularioPerfil } from '../../hooks/useFormularioPerfil'
import { CampoExperiencia, Campos } from './CamposIdentificacaoStyles'

export function CamposIdentificacao() {
  const { control, getValues, setValue } = useFormularioPerfil()

  const aoMudarCidade = (cidade: CidadeSelecionada | null, aoMudar: (cidade: CidadeSelecionada | null) => void) => {
    aoMudar(cidade)
    if (cidade && getValues('regioes').length === 0) {
      setValue('regioes', [cidade], { shouldDirty: true })
    }
  }

  return (
    <Campos>
      <CampoTexto
        control={control}
        name="nomeProfissional"
        label="Nome profissional"
        helperText="Como os clientes vão te encontrar, ex.: João Eletricista."
      />
      <Controller
        name="cidade"
        control={control}
        render={({ field, fieldState }) => (
          <SeletorCidade
            valor={field.value}
            aoMudar={(cidade) => aoMudarCidade(cidade, field.onChange)}
            erro={fieldState.error?.message}
          />
        )}
      />
      <CampoExperiencia>
        <CampoTexto
          control={control}
          name="anosExperiencia"
          label="Anos de experiência (opcional)"
          inputMode="numeric"
        />
      </CampoExperiencia>
      <CampoTexto
        control={control}
        name="descricao"
        label="Apresentação (opcional)"
        multiline
        minRows={4}
        maxRows={12}
        helperText="Conte o que você faz, há quanto tempo e o que te diferencia. Até 2000 caracteres."
      />
    </Campos>
  )
}
