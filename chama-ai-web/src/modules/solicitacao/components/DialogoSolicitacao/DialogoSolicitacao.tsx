import { useState, type ReactNode } from 'react'
import { Alert, Button, Dialog, IconButton, MenuItem, Typography, useMediaQuery } from '@mui/material'
import { useTheme } from '@mui/material/styles'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { interpretarErroApi } from '../../../../shared/api/erroApi'
import { CampoTexto } from '../../../../shared/components/CampoTexto/CampoTexto'
import { EstadoVazio } from '../../../../shared/components/EstadoVazio/EstadoVazio'
import { aplicarErrosNosCampos } from '../../../../shared/utils/formulario'
import { Icon } from '../../../../theme'
import { solicitacaoSchema, type SolicitacaoFormulario } from '../../schemas/solicitacaoSchema'
import type { Solicitacao } from '../../types'
import {
  Acoes,
  AvisoWhatsapp,
  Cabecalho,
  Campos,
  Confirmacao,
  Formulario,
  OutrosContatos,
  Subtitulo,
  Titulo,
  Titulos,
} from './DialogoSolicitacaoStyles'

const CAMPOS: (keyof SolicitacaoFormulario)[] = ['servicoId', 'descricao']
const ID_TITULO = 'titulo-dialogo-solicitacao'

interface OpcaoServico {
  id: string
  titulo: string
}

interface DialogoSolicitacaoProps {
  aberto: boolean
  nomeProfissional: string
  servicos: OpcaoServico[]
  servicoInicialId: string | null
  enviando: boolean
  solicitacaoCriada: Solicitacao | null
  outrosContatos: ReactNode
  aoEnviar: (dados: SolicitacaoFormulario) => Promise<unknown>
  aoFechar: () => void
}

export function DialogoSolicitacao({
  aberto,
  nomeProfissional,
  servicos,
  servicoInicialId,
  enviando,
  solicitacaoCriada,
  outrosContatos,
  aoEnviar,
  aoFechar,
}: DialogoSolicitacaoProps) {
  const theme = useTheme()
  const telaCheia = useMediaQuery(theme.breakpoints.down('sm'))
  const [mensagemErro, setMensagemErro] = useState<string | null>(null)
  const { control, handleSubmit, setError, reset } = useForm<SolicitacaoFormulario>({
    resolver: zodResolver(solicitacaoSchema),
    defaultValues: {
      servicoId: servicos.some((servico) => servico.id === servicoInicialId) ? (servicoInicialId ?? '') : '',
      descricao: '',
    },
  })

  const enviar = handleSubmit(async (dados) => {
    setMensagemErro(null)
    try {
      await aoEnviar(dados)
      reset()
    } catch (erro) {
      const erroApi = interpretarErroApi(erro)
      if (!aplicarErrosNosCampos(erroApi, setError, CAMPOS)) {
        setMensagemErro(erroApi.mensagem)
      }
    }
  })

  const fechar = () => {
    if (!enviando) {
      aoFechar()
    }
  }

  const cabecalho = (
    <Cabecalho>
      <Titulos>
        <Titulo variant="h3" component="h2" id={ID_TITULO}>
          {solicitacaoCriada ? 'Solicitação enviada' : 'Solicitar serviço'}
        </Titulo>
        <Subtitulo variant="body2">{nomeProfissional}</Subtitulo>
      </Titulos>
      <IconButton onClick={fechar} disabled={enviando} aria-label="Fechar">
        <Icon name="fechar" />
      </IconButton>
    </Cabecalho>
  )

  const confirmacao = solicitacaoCriada && (
    <>
      <Confirmacao>
        <EstadoVazio
          icone="checkCirculo"
          titulo="Pedido registrado!"
          descricao={
            solicitacaoCriada.linkWhatsapp
              ? 'Abrimos o WhatsApp com sua mensagem pronta. Se ele não abriu, use o botão abaixo para combinar os detalhes.'
              : 'Este profissional não tem WhatsApp cadastrado. Use um dos contatos abaixo para combinar os detalhes.'
          }
          acao={
            solicitacaoCriada.linkWhatsapp && (
              <Button
                component="a"
                href={solicitacaoCriada.linkWhatsapp}
                target="_blank"
                rel="noopener noreferrer"
                color="success"
                size="large"
                startIcon={<Icon name="mensagem" size="sm" />}
              >
                Abrir conversa no WhatsApp
              </Button>
            )
          }
        />
        {!solicitacaoCriada.linkWhatsapp && (
          <OutrosContatos aria-labelledby="titulo-outros-contatos">
            <Typography variant="h5" component="h3" id="titulo-outros-contatos">
              Contatos do profissional
            </Typography>
            {outrosContatos}
          </OutrosContatos>
        )}
      </Confirmacao>
      <Acoes>
        <Button variant="outlined" onClick={aoFechar}>
          Fechar
        </Button>
      </Acoes>
    </>
  )

  const formulario = (
    <Formulario onSubmit={enviar} noValidate>
      <Campos>
        {mensagemErro && <Alert severity="error">{mensagemErro}</Alert>}
        {servicos.length > 0 && (
          <CampoTexto
            control={control}
            name="servicoId"
            label="Serviço"
            select
            slotProps={{ select: { displayEmpty: true }, inputLabel: { shrink: true } }}
          >
            <MenuItem value="">Outro / não sei ainda</MenuItem>
            {servicos.map((servico) => (
              <MenuItem key={servico.id} value={servico.id}>
                {servico.titulo}
              </MenuItem>
            ))}
          </CampoTexto>
        )}
        <CampoTexto
          control={control}
          name="descricao"
          label="O que você precisa?"
          multiline
          minRows={4}
          maxRows={10}
          autoFocus
          helperText="Conte o problema, o local e quando seria bom para você."
        />
        <AvisoWhatsapp variant="body2">
          <Icon name="mensagem" size="sm" />
          Ao enviar, abrimos o WhatsApp do profissional com o seu pedido já escrito.
        </AvisoWhatsapp>
      </Campos>
      <Acoes>
        <Button variant="outlined" onClick={fechar} disabled={enviando}>
          Cancelar
        </Button>
        <Button type="submit" loading={enviando}>
          Enviar solicitação
        </Button>
      </Acoes>
    </Formulario>
  )

  return (
    <Dialog
      open={aberto}
      onClose={fechar}
      fullScreen={telaCheia}
      fullWidth
      maxWidth="sm"
      aria-labelledby={ID_TITULO}
    >
      {cabecalho}
      {confirmacao || formulario}
    </Dialog>
  )
}
