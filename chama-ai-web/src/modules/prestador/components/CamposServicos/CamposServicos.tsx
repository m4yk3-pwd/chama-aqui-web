import { TextField } from '@mui/material'
import { Controller, useFieldArray, useWatch } from 'react-hook-form'
import { CampoTexto } from '../../../../shared/components/CampoTexto/CampoTexto'
import type { Categoria } from '../../../categoria'
import { useFormularioPerfil } from '../../hooks/useFormularioPerfil'
import { LIMITES_PERFIL, NOVO_SERVICO } from '../../schemas/perfilPrestadorSchema'
import { ItemEditavel } from '../ItemEditavel/ItemEditavel'
import { ListaEditavel } from '../ListaEditavel/ListaEditavel'
import { LinhaPreco } from './CamposServicosStyles'

interface CamposServicosProps {
  categorias: Categoria[]
}

export function CamposServicos({ categorias }: CamposServicosProps) {
  const { control, formState } = useFormularioPerfil()
  const { fields, append, remove } = useFieldArray({ control, name: 'servicos' })
  const categoriaIds = useWatch({ control, name: 'categoriaIds' })
  const categoriasDoPerfil = categorias.filter((categoria) => categoriaIds.includes(categoria.id))

  const adicionar = () =>
    append({ ...NOVO_SERVICO, categoriaId: categoriasDoPerfil.length === 1 ? categoriasDoPerfil[0].id : '' })

  return (
    <ListaEditavel
      rotulo="Serviços oferecidos"
      quantidade={fields.length}
      maximo={LIMITES_PERFIL.servicos}
      rotuloAdicionar="Adicionar serviço"
      aoAdicionar={adicionar}
      vazio="Nenhum serviço cadastrado. Serviços com preço ajudam o cliente a comparar e a pedir."
      erro={formState.errors.servicos?.message ?? formState.errors.servicos?.root?.message}
      bloqueioAdicionar={categoriasDoPerfil.length === 0 ? 'Escolha uma categoria antes de adicionar serviços.' : undefined}
    >
      {fields.map((campo, indice) => (
        <ItemEditavel
          key={campo.id}
          titulo={`Serviço ${indice + 1}`}
          rotuloRemover={`Remover serviço ${indice + 1}`}
          aoRemover={() => remove(indice)}
        >
          <CampoTexto
            control={control}
            name={`servicos.${indice}.titulo`}
            label="Nome do serviço"
            placeholder="Ex.: Instalação de chuveiro"
          />
          <Controller
            name={`servicos.${indice}.categoriaId`}
            control={control}
            render={({ field: { ref, ...campoCategoria }, fieldState }) => (
              <TextField
                {...campoCategoria}
                inputRef={ref}
                select
                label="Categoria"
                error={!!fieldState.error}
                helperText={fieldState.error?.message}
                slotProps={{ select: { native: true }, inputLabel: { shrink: true } }}
              >
                <option value="">Escolha</option>
                {categoriasDoPerfil.map((categoria) => (
                  <option key={categoria.id} value={categoria.id}>
                    {categoria.nome}
                  </option>
                ))}
              </TextField>
            )}
          />
          <LinhaPreco>
            <CampoTexto
              control={control}
              name={`servicos.${indice}.precoAPartirDe`}
              label="Preço a partir de, em R$ (opcional)"
              inputMode="decimal"
              placeholder="80,00"
            />
            <CampoTexto
              control={control}
              name={`servicos.${indice}.unidadePreco`}
              label="Cobrado por (opcional)"
              placeholder="Ex.: hora, visita, diária"
            />
          </LinhaPreco>
          <CampoTexto
            control={control}
            name={`servicos.${indice}.descricao`}
            label="Descrição (opcional)"
            multiline
            minRows={2}
            maxRows={6}
          />
        </ItemEditavel>
      ))}
    </ListaEditavel>
  )
}
