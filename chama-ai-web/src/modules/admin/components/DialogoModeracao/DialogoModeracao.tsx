import { useState } from 'react'
import { Alert, Button, Typography } from '@mui/material'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { interpretarErroApi } from '../../../../shared/api/erroApi'
import { CampoTexto } from '../../../../shared/components/CampoTexto/CampoTexto'
import { Dialogo } from '../../../../shared/components/Dialogo/Dialogo'
import { aplicarErrosNosCampos } from '../../../../shared/utils/formulario'
import { moderacaoSchema, type ModeracaoFormulario } from '../../schemas/moderacaoSchema'

const CAMPOS: (keyof ModeracaoFormulario)[] = ['motivo']

interface DialogoModeracaoProps {
  aberto: boolean
  titulo: string
  subtitulo: string
  descricao: string
  rotuloConfirmar: string
  destrutivo: boolean
  enviando: boolean
  aoConfirmar: (motivo: string | null) => Promise<unknown>
  aoFechar: () => void
}

export function DialogoModeracao({
  aberto,
  titulo,
  subtitulo,
  descricao,
  rotuloConfirmar,
  destrutivo,
  enviando,
  aoConfirmar,
  aoFechar,
}: DialogoModeracaoProps) {
  const [mensagemErro, setMensagemErro] = useState<string | null>(null)
  const { control, handleSubmit, setError } = useForm<ModeracaoFormulario>({
    resolver: zodResolver(moderacaoSchema),
    defaultValues: { motivo: '' },
  })

  const confirmar = handleSubmit(async ({ motivo }) => {
    setMensagemErro(null)
    try {
      await aoConfirmar(motivo || null)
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
      aoEnviar={confirmar}
      aoFechar={aoFechar}
      acoes={
        <>
          <Button variant="outlined" onClick={aoFechar} disabled={enviando}>
            Voltar
          </Button>
          <Button type="submit" color={destrutivo ? 'error' : 'primary'} loading={enviando}>
            {rotuloConfirmar}
          </Button>
        </>
      }
    >
      {mensagemErro && <Alert severity="error">{mensagemErro}</Alert>}
      <Typography variant="body2">{descricao}</Typography>
      <CampoTexto
        control={control}
        name="motivo"
        label="Motivo (opcional)"
        helperText="Fica registrado no histórico de moderação."
        multiline
        minRows={2}
        maxRows={6}
      />
    </Dialogo>
  )
}
