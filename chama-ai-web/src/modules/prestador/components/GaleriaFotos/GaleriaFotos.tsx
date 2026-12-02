import type { FotoPrestador } from '../../types'
import { Foto, Item, Lista } from './GaleriaFotosStyles'

interface GaleriaFotosProps {
  fotos: FotoPrestador[]
  nomeProfissional: string
}

export function GaleriaFotos({ fotos, nomeProfissional }: GaleriaFotosProps) {
  const ordenadas = [...fotos].sort((a, b) => a.ordem - b.ordem)

  return (
    <Lista>
      {ordenadas.map((foto, indice) => (
        <Item key={foto.id}>
          <Foto
            src={foto.url}
            alt={foto.textoAlternativo ?? `Trabalho ${indice + 1} de ${nomeProfissional}`}
            loading="lazy"
          />
        </Item>
      ))}
    </Lista>
  )
}
