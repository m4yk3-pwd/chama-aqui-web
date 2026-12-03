import { useState } from 'react'
import { Alert, Button } from '@mui/material'
import { zodResolver } from '@hookform/resolvers/zod'
import { Controller, useForm } from 'react-hook-form'
import { interpretarErroApi } from '../../../../shared/api/erroApi'
import { CampoTexto } from '../../../../shared/components/CampoTexto/CampoTexto'
import { Dialogo } from '../../../../shared/components/Dialogo/Dialogo'
import { aplicarErrosNosCampos } from '../../../../shared/utils/formulario'
import { Icon } from '../../../../theme'
import { avaliacaoSchema, NOTA_MAXIMA, type AvaliacaoFormulario } from '../../schemas/avaliacaoSchema'
import { CampoNota, DescricaoNota, ErroNota, Estrelas, Legenda, LinhaNota } from './DialogoAvaliacaoStyles'

const CAMPOS: (keyof AvaliacaoFormulario)[] = ['nota', 'comentario']
const ID_ERRO_NOTA = 'erro-nota-avaliacao'

const ROTULO_NOTA: Record<number, string> = {
  1: 'Péssimo',
  2: 'Ruim',
  3: 'Regular',
  4: 'Bom',
  5: 'Ótimo',
}

interface DialogoAvaliacaoProps {
  aberto: boolean
  titulo: string
  subtitulo: string
  enviando: boolean
  aoEnviar: (dados: AvaliacaoFormulario) => Promise<unknown>
  aoFechar: () => void
}

export function DialogoAvaliacao({
  aberto,
  titulo,
  subtitulo,
  enviando,
  aoEnviar,
  aoFechar,
}: DialogoAvaliacaoProps) {
  const [mensagemErro, setMensagemErro] = useState<string | null>(null)
  const { control, handleSubmit, setError } = useForm<AvaliacaoFormulario>({
    resolver: zodResolver(avaliacaoSchema),
    defaultValues: { nota: 0, comentario: '' },
  })

  const enviar = handleSubmit(async (dados) => {
    setMensagemErro(null)
    try {
      await aoEnviar(dados)
    } catch (erro) {
      const erroApi = interpretarErroApi(erro)
      if (!aplicarErrosNosCampos(erroApi, setError, CAMPOS)) {
        setMensagemErro(erroApi.mensagem)
      }
    }
  })

  return (
    <Dialogo
      aberto={aberto}
      titulo={titulo}
      subtitulo={subtitulo}
      fechamentoBloqueado={enviando}
      aoEnviar={enviar}
      aoFechar={aoFechar}
      acoes={
        <>
          <Button variant="outlined" onClick={aoFechar} disabled={enviando}>
            Agora não
          </Button>
          <Button type="submit" loading={enviando}>
            Enviar avaliação
          </Button>
        </>
      }
    >
      {mensagemErro && <Alert severity="error">{mensagemErro}</Alert>}
      <Controller
        name="nota"
        control={control}
        render={({ field, fieldState }) => (
          <CampoNota aria-describedby={fieldState.error ? ID_ERRO_NOTA : undefined}>
            <Legenda>Sua nota</Legenda>
            <LinhaNota>
              <Estrelas
                name={field.name}
                value={field.value || null}
                onChange={(_, valor) => field.onChange(valor ?? 0)}
                onBlur={field.onBlur}
                max={NOTA_MAXIMA}
                precision={1}
                size="large"
                icon={<Icon name="avaliacao" size="xl" />}
                emptyIcon={<Icon name="avaliacao" size="xl" />}
                getLabelText={(valor) => `${valor} de ${NOTA_MAXIMA}, ${ROTULO_NOTA[valor]}`}
              />
              {field.value > 0 && <DescricaoNota variant="body2">{ROTULO_NOTA[field.value]}</DescricaoNota>}
            </LinhaNota>
            {fieldState.error && (
              <ErroNota variant="caption" id={ID_ERRO_NOTA} role="alert">
                {fieldState.error.message}
              </ErroNota>
            )}
          </CampoNota>
        )}
      />
      <CampoTexto
        control={control}
        name="comentario"
        label="Comentário (opcional)"
        multiline
        minRows={3}
        maxRows={8}
        helperText="Conte como foi o atendimento. Seu primeiro nome aparece junto da avaliação."
      />
    </Dialogo>
  )
}
