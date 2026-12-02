import { formatarTelefone } from '../../../../shared/utils/formatacao'
import { Icon, type IconName } from '../../../../theme'
import type { ContatoPrestador } from '../../types'
import { Item, LinkContato, Lista, TextoContato, TipoContato } from './ListaContatosStyles'

const ICONE_POR_TIPO: Record<string, IconName> = {
  WHATSAPP: 'mensagem',
  TELEFONE: 'telefone',
  EMAIL: 'email',
  INSTAGRAM: 'redeSocial',
  SITE: 'site',
}

const TIPOS_TELEFONE = ['WHATSAPP', 'TELEFONE']

function exibirValor(contato: ContatoPrestador) {
  return TIPOS_TELEFONE.includes(contato.tipo) ? formatarTelefone(contato.valor) : contato.valor
}

function abreEmNovaAba(link: string) {
  return link.startsWith('http')
}

interface ListaContatosProps {
  contatos: ContatoPrestador[]
}

export function ListaContatos({ contatos }: ListaContatosProps) {
  const ordenados = [...contatos].sort((a, b) => Number(b.principal) - Number(a.principal))

  return (
    <Lista>
      {ordenados.map((contato) => {
        const conteudo = (
          <>
            <Icon name={ICONE_POR_TIPO[contato.tipo] ?? 'link'} size="sm" />
            <TipoContato>{contato.tipoNome}:</TipoContato>
            <TextoContato>{exibirValor(contato)}</TextoContato>
          </>
        )

        return (
          <Item key={`${contato.tipo}-${contato.valor}`}>
            {contato.link ? (
              <LinkContato
                href={contato.link}
                {...(abreEmNovaAba(contato.link) && { target: '_blank', rel: 'noopener noreferrer' })}
              >
                {conteudo}
              </LinkContato>
            ) : (
              conteudo
            )}
          </Item>
        )
      })}
    </Lista>
  )
}
