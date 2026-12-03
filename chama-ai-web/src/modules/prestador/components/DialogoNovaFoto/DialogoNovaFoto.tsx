import { useEffect, useMemo, useState } from 'react'
import { Alert, Button } from '@mui/material'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { interpretarErroApi } from '../../../../shared/api/erroApi'
import { CampoTexto } from '../../../../shared/components/CampoTexto/CampoTexto'
import { Dialogo } from '../../../../shared/components/Dialogo/Dialogo'
import { fotoPortfolioSchema, type FotoPortfolioFormulario } from '../../schemas/fotoPortfolioSchema'
import { Previa } from './DialogoNovaFotoStyles'

interface DialogoNovaFotoProps {
  aberto: boolean
  arquivo: File
  enviando: boolean
  aoEnviar: (textoAlternativo: string | null) => Promise<unknown>
  aoFechar: () => void
}

export function DialogoNovaFoto({ aberto, arquivo, enviando, aoEnviar, aoFechar }: DialogoNovaFotoProps) {
  const [mensagemErro, setMensagemErro] = useState<string | null>(null)
  const previa = useMemo(() => URL.createObjectURL(arquivo), [arquivo])
  const { control, handleSubmit } = useForm<FotoPortfolioFormulario>({
    resolver: zodResolver(fotoPortfolioSchema),
    defaultValues: { textoAlternativo: '' },
  })

  useEffect(() => () => URL.revokeObjectURL(previa), [previa])

  const enviar = handleSubmit(async ({ textoAlternativo }) => {
    setMensagemErro(null)
    try {
      await aoEnviar(textoAlternativo || null)
    } catch (erro) {
      setMensagemErro(interpretarErroApi(erro).mensagem)
    }
  })

  return (
    <Dialogo
      aberto={aberto}
      titulo="Adicionar foto ao portfólio"
      fechamentoBloqueado={enviando}
      aoEnviar={enviar}
      aoFechar={aoFechar}
      acoes={
        <>
          <Button variant="outlined" onClick={aoFechar} disabled={enviando}>
            Cancelar
          </Button>
          <Button type="submit" loading={enviando}>
            Enviar foto
          </Button>
        </>
      }
    >
      {mensagemErro && <Alert severity="error">{mensagemErro}</Alert>}
      <Previa src={previa} alt="Prévia da foto escolhida" />
      <CampoTexto
        control={control}
        name="textoAlternativo"
        label="O que aparece na foto? (opcional)"
        placeholder="Ex.: Quadro de luz instalado em residência"
        helperText="Ajuda quem usa leitor de tela a entender a imagem."
      />
    </Dialogo>
  )
}
