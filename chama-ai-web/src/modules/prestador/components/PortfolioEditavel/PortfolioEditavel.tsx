import { useRef, type ChangeEvent } from 'react'
import { Button, IconButton } from '@mui/material'
import { TIPOS_IMAGEM_ACEITOS } from '../../../../shared/utils/validacao'
import { Icon } from '../../../../theme'
import type { FotoPrestador } from '../../types'
import { Acoes, BotaoRemover, Dica, Foto, Grade, Item, Vazio } from './PortfolioEditavelStyles'

interface PortfolioEditavelProps {
  fotos: FotoPrestador[]
  maximo: number
  removendoId: string | null
  aoSelecionarArquivo: (arquivo: File) => void
  aoRemover: (foto: FotoPrestador) => void
}

function descreverFoto(foto: FotoPrestador, indice: number) {
  return foto.textoAlternativo || `Foto ${indice + 1} do portfólio`
}

export function PortfolioEditavel({
  fotos,
  maximo,
  removendoId,
  aoSelecionarArquivo,
  aoRemover,
}: PortfolioEditavelProps) {
  const campoArquivo = useRef<HTMLInputElement>(null)
  const limiteAtingido = fotos.length >= maximo

  const aoEscolherArquivo = (evento: ChangeEvent<HTMLInputElement>) => {
    const arquivo = evento.target.files?.[0]
    evento.target.value = ''
    if (arquivo) {
      aoSelecionarArquivo(arquivo)
    }
  }

  const ordenadas = [...fotos].sort((a, b) => a.ordem - b.ordem)

  return (
    <>
      {ordenadas.length === 0 ? (
        <Vazio variant="body2">Nenhuma foto ainda. Mostre trabalhos que você já fez.</Vazio>
      ) : (
        <Grade aria-label="Fotos do portfólio">
          {ordenadas.map((foto, indice) => (
            <Item key={foto.id}>
              <Foto src={foto.url} alt={descreverFoto(foto, indice)} loading="lazy" />
              <BotaoRemover>
                <IconButton
                  size="small"
                  color="error"
                  onClick={() => aoRemover(foto)}
                  disabled={removendoId === foto.id}
                  aria-label={`Remover ${descreverFoto(foto, indice)}`}
                >
                  <Icon name="excluir" size="sm" />
                </IconButton>
              </BotaoRemover>
            </Item>
          ))}
        </Grade>
      )}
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
          variant="outlined"
          size="small"
          onClick={() => campoArquivo.current?.click()}
          disabled={limiteAtingido}
          startIcon={<Icon name="enviarFoto" size="sm" />}
        >
          Adicionar foto
        </Button>
        <Dica variant="caption">
          {limiteAtingido
            ? `Limite de ${maximo} fotos atingido.`
            : `${fotos.length} de ${maximo} · JPEG, PNG ou WebP de até 5 MB.`}
        </Dica>
      </Acoes>
    </>
  )
}
