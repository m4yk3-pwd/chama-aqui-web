import { useState } from 'react'
import { Alert, Button, Typography } from '@mui/material'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { interpretarErroApi } from '../../../../shared/api/erroApi'
import { CampoTexto } from '../../../../shared/components/CampoTexto/CampoTexto'
import { Dialogo } from '../../../../shared/components/Dialogo/Dialogo'
import { aplicarErrosNosCampos } from '../../../../shared/utils/formulario'
import { cancelamentoSchema, type CancelamentoFormulario } from '../../schemas/cancelamentoSchema'

const CAMPOS: (keyof CancelamentoFormulario)[] = ['motivo']

interface DialogoCancelamentoProps {
  aberto: boolean
  nomeProfissional: string
  cancelando: boolean
  aoConfirmar: (dados: CancelamentoFormulario) => Promise<unknown>
  aoFechar: () => void
}

export function DialogoCancelamento({
  aberto,
  nomeProfissional,
  cancelando,
  aoConfirmar,
  aoFechar,
}: DialogoCancelamentoProps) {
  const [mensagemErro, setMensagemErro] = useState<string | null>(null)
  const { control, handleSubmit, setError } = useForm<CancelamentoFormulario>({
    resolver: zodResolver(cancelamentoSchema),
    defaultValues: { motivo: '' },
  })

  const confirmar = handleSubmit(async (dados) => {
    setMensagemErro(null)
    try {
      await aoConfirmar(dados)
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
      titulo="Cancelar solicitação?"
      subtitulo={nomeProfissional}
      fechamentoBloqueado={cancelando}
      aoEnviar={confirmar}
      aoFechar={aoFechar}
      acoes={
        <>
          <Button variant="outlined" onClick={aoFechar} disabled={cancelando}>
            Voltar
          </Button>
          <Button type="submit" color="error" loading={cancelando}>
            Cancelar solicitação
          </Button>
        </>
      }
    >
      {mensagemErro && <Alert severity="error">{mensagemErro}</Alert>}
      <Typography variant="body2">
        O profissional deixa de ver este pedido como pendente. Essa ação não pode ser desfeita.
      </Typography>
      <CampoTexto
        control={control}
        name="motivo"
        label="Motivo (opcional)"
        multiline
        minRows={2}
        maxRows={6}
      />
    </Dialogo>
  )
}
