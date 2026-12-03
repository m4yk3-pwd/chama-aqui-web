import { useRef, type ChangeEvent } from 'react'
import { Button } from '@mui/material'
import { AvatarIniciais } from '../../../../shared/components/AvatarIniciais/AvatarIniciais'
import { TIPOS_IMAGEM_ACEITOS } from '../../../../shared/utils/validacao'
import { Icon } from '../../../../theme'
import { Acoes, Container, Dica, Identificacao, Informacoes, Nome } from './FotoContaStyles'

interface FotoContaProps {
  nome: string
  fotoUrl: string | null
  detalhe: string
  enviando: boolean
  removendo: boolean
  aoSelecionarArquivo: (arquivo: File) => void
  aoRemover: () => void
}

export function FotoConta({
  nome,
  fotoUrl,
  detalhe,
  enviando,
  removendo,
  aoSelecionarArquivo,
  aoRemover,
}: FotoContaProps) {
  const campoArquivo = useRef<HTMLInputElement>(null)
  const ocupado = enviando || removendo

  const aoEscolherArquivo = (evento: ChangeEvent<HTMLInputElement>) => {
    const arquivo = evento.target.files?.[0]
    evento.target.value = ''
    if (arquivo) {
      aoSelecionarArquivo(arquivo)
    }
  }

  return (
    <Container>
      <Identificacao>
        <AvatarIniciais nome={nome} fotoUrl={fotoUrl} tamanho="xl" />
        <Informacoes>
          <Nome variant="h5" component="p">
            {nome}
          </Nome>
          <Dica variant="body2">{detalhe}</Dica>
        </Informacoes>
      </Identificacao>
      <input
        ref={campoArquivo}
        type="file"
        accept={TIPOS_IMAGEM_ACEITOS.join(',')}
        hidden
        tabIndex={-1}
        aria-hidden
        onChange={aoEscolherArquivo}
      />
      <Acoes>
        <Button
          size="small"
          onClick={() => campoArquivo.current?.click()}
          loading={enviando}
          disabled={removendo}
          startIcon={<Icon name="enviarFoto" size="sm" />}
        >
          {fotoUrl ? 'Trocar foto' : 'Enviar foto'}
        </Button>
        {fotoUrl && (
          <Button
            size="small"
            variant="outlined"
            color="error"
            onClick={aoRemover}
            disabled={ocupado}
            startIcon={<Icon name="excluir" size="sm" />}
          >
            Remover foto
          </Button>
        )}
      </Acoes>
      <Dica variant="caption">JPEG, PNG ou WebP de até 5 MB.</Dica>
    </Container>
  )
}
