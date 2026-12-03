import { FormControlLabel, Radio, TextField } from '@mui/material'
import { Controller, useFieldArray, useWatch } from 'react-hook-form'
import { CampoTexto } from '../../../../shared/components/CampoTexto/CampoTexto'
import { useFormularioPerfil } from '../../hooks/useFormularioPerfil'
import { LIMITES_PERFIL, NOVO_CONTATO } from '../../schemas/perfilPrestadorSchema'
import type { TipoContato } from '../../types'
import { ItemEditavel } from '../ItemEditavel/ItemEditavel'
import { ListaEditavel } from '../ListaEditavel/ListaEditavel'
import { LinhaContato } from './CamposContatosStyles'

const CAMPO_POR_TIPO: Record<string, { rotulo: string; type: string; inputMode: 'tel' | 'email' | 'url' | 'text' }> = {
  WHATSAPP: { rotulo: 'Número do WhatsApp', type: 'tel', inputMode: 'tel' },
  TELEFONE: { rotulo: 'Número do telefone', type: 'tel', inputMode: 'tel' },
  EMAIL: { rotulo: 'E-mail', type: 'email', inputMode: 'email' },
  INSTAGRAM: { rotulo: 'Usuário do Instagram', type: 'text', inputMode: 'text' },
  SITE: { rotulo: 'Endereço do site', type: 'url', inputMode: 'url' },
}

const CAMPO_PADRAO = { rotulo: 'Contato', type: 'text', inputMode: 'text' } as const

interface CamposContatosProps {
  tiposContato: TipoContato[]
}

export function CamposContatos({ tiposContato }: CamposContatosProps) {
  const { control, setValue, getValues, formState } = useFormularioPerfil()
  const { fields, append, remove } = useFieldArray({ control, name: 'contatos' })
  const contatos = useWatch({ control, name: 'contatos' })

  const marcarPrincipal = (indicePrincipal: number) =>
    getValues('contatos').forEach((_, indice) =>
      setValue(`contatos.${indice}.principal`, indice === indicePrincipal, { shouldDirty: true }),
    )

  const adicionar = () => append({ ...NOVO_CONTATO, principal: fields.length === 0 })

  const removerContato = (indice: number) => {
    const eraPrincipal = getValues(`contatos.${indice}.principal`)
    remove(indice)
    if (eraPrincipal && getValues('contatos').length > 0) {
      marcarPrincipal(0)
    }
  }

  const erroLista = formState.errors.contatos?.message ?? formState.errors.contatos?.root?.message

  return (
    <ListaEditavel
      rotulo="Formas de contato"
      quantidade={fields.length}
      maximo={LIMITES_PERFIL.contatos}
      rotuloAdicionar="Adicionar contato"
      aoAdicionar={adicionar}
      vazio="Nenhuma forma de contato. Sem contato, seu perfil não aparece na busca."
      erro={erroLista}
    >
      {fields.map((campo, indice) => {
        const tipo = contatos?.[indice]?.tipo ?? campo.tipo
        const configuracao = CAMPO_POR_TIPO[tipo] ?? CAMPO_PADRAO

        return (
          <ItemEditavel
            key={campo.id}
            titulo={`Contato ${indice + 1}`}
            rotuloRemover={`Remover contato ${indice + 1}`}
            aoRemover={() => removerContato(indice)}
          >
            <LinhaContato>
              <Controller
                name={`contatos.${indice}.tipo`}
                control={control}
                render={({ field: { ref, ...campoTipo }, fieldState }) => (
                  <TextField
                    {...campoTipo}
                    inputRef={ref}
                    select
                    label="Tipo"
                    error={!!fieldState.error}
                    helperText={fieldState.error?.message}
                    slotProps={{ select: { native: true }, inputLabel: { shrink: true } }}
                  >
                    {tiposContato.map((tipoContato) => (
                      <option key={tipoContato.codigo} value={tipoContato.codigo}>
                        {tipoContato.nome}
                      </option>
                    ))}
                  </TextField>
                )}
              />
              <CampoTexto
                control={control}
                name={`contatos.${indice}.valor`}
                label={configuracao.rotulo}
                type={configuracao.type}
                inputMode={configuracao.inputMode}
              />
            </LinhaContato>
            <FormControlLabel
              control={
                <Radio
                  name="contato-principal"
                  checked={!!contatos?.[indice]?.principal}
                  onChange={() => marcarPrincipal(indice)}
                />
              }
              label="Contato principal (aparece em destaque no perfil)"
            />
          </ItemEditavel>
        )
      })}
    </ListaEditavel>
  )
}
