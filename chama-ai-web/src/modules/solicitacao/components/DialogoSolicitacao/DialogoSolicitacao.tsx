import { useState, type ReactNode } from 'react'
import { Alert, Button, MenuItem, Typography } from '@mui/material'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { interpretarErroApi } from '../../../../shared/api/erroApi'
import { CampoTexto } from '../../../../shared/components/CampoTexto/CampoTexto'
import { Dialogo } from '../../../../shared/components/Dialogo/Dialogo'
import { EstadoVazio } from '../../../../shared/components/EstadoVazio/EstadoVazio'
import { aplicarErrosNosCampos } from '../../../../shared/utils/formulario'
import { Icon } from '../../../../theme'
import { solicitacaoSchema, type SolicitacaoFormulario } from '../../schemas/solicitacaoSchema'
import type { Solicitacao } from '../../types'
import { AvisoWhatsapp, OutrosContatos } from './DialogoSolicitacaoStyles'

const CAMPOS: (keyof SolicitacaoFormulario)[] = ['servicoId', 'descricao']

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

  if (solicitacaoCriada) {
    return (
      <Dialogo
        aberto={aberto}
        titulo="Solicitação enviada"
        subtitulo={nomeProfissional}
        aoFechar={aoFechar}
        acoes={
          <Button variant="outlined" onClick={aoFechar}>
            Fechar
          </Button>
        }
      >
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
      </Dialogo>
    )
  }

  return (
    <Dialogo
      aberto={aberto}
      titulo="Solicitar serviço"
      subtitulo={nomeProfissional}
      fechamentoBloqueado={enviando}
      aoEnviar={enviar}
      aoFechar={aoFechar}
      acoes={
        <>
          <Button variant="outlined" onClick={aoFechar} disabled={enviando}>
            Cancelar
          </Button>
          <Button type="submit" loading={enviando}>
            Enviar solicitação
          </Button>
        </>
      }
    >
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
    </Dialogo>
  )
}
