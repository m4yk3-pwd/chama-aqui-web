import type { ReactNode } from 'react'
import { AvatarIniciais } from '../../../../shared/components/AvatarIniciais/AvatarIniciais'
import { formatarData } from '../../../../shared/utils/formatacao'
import type { Avaliacao } from '../../types'
import { EstrelasNota } from '../EstrelasNota/EstrelasNota'
import {
  AcoesAvaliacao,
  Autor,
  Cabecalho,
  Comentario,
  DataAvaliacao,
  Identificacao,
  Item,
  Lista,
  LinhaNota,
  Servico,
} from './ListaAvaliacoesStyles'

interface ListaAvaliacoesProps {
  avaliacoes: Avaliacao[]
  acoes?: (avaliacao: Avaliacao) => ReactNode
}

export function ListaAvaliacoes({ avaliacoes, acoes }: ListaAvaliacoesProps) {
  return (
    <Lista>
      {avaliacoes.map((avaliacao) => (
        <Item key={avaliacao.id}>
          <Cabecalho>
            <AvatarIniciais nome={avaliacao.autor} fotoUrl={null} tamanho="sm" />
            <Identificacao>
              <Autor variant="subtitle2" component="p">
                {avaliacao.autor}
              </Autor>
              <LinhaNota>
                <EstrelasNota nota={avaliacao.nota} />
                <DataAvaliacao variant="caption" component="time" dateTime={avaliacao.avaliadaEm}>
                  {formatarData(avaliacao.avaliadaEm)}
                </DataAvaliacao>
              </LinhaNota>
            </Identificacao>
          </Cabecalho>
          {avaliacao.servicoTitulo && <Servico variant="caption">{avaliacao.servicoTitulo}</Servico>}
          {avaliacao.comentario && <Comentario variant="body2">{avaliacao.comentario}</Comentario>}
          {acoes && <AcoesAvaliacao>{acoes(avaliacao)}</AcoesAvaliacao>}
        </Item>
      ))}
    </Lista>
  )
}
