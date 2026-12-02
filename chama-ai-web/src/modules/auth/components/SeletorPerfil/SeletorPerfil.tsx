import { FormHelperText } from '@mui/material'
import { Icon, type IconName } from '../../../../theme'
import type { TipoPerfilCadastro } from '../../types'
import {
  DescricaoOpcao,
  EntradaOculta,
  Grupo,
  Legenda,
  Opcao,
  Opcoes,
  TituloOpcao,
} from './SeletorPerfilStyles'

interface OpcaoPerfil {
  valor: TipoPerfilCadastro
  icone: IconName
  titulo: string
  descricao: string
}

const OPCOES: OpcaoPerfil[] = [
  {
    valor: 'CLIENTE',
    icone: 'buscar',
    titulo: 'Quero contratar',
    descricao: 'Encontre profissionais da sua cidade.',
  },
  {
    valor: 'PRESTADOR',
    icone: 'ferramenta',
    titulo: 'Quero oferecer serviços',
    descricao: 'Divulgue seu trabalho para quem está perto.',
  },
]

interface SeletorPerfilProps {
  name: string
  valor: TipoPerfilCadastro | undefined
  aoMudar: (valor: TipoPerfilCadastro) => void
  erro?: string
}

export function SeletorPerfil({ name, valor, aoMudar, erro }: SeletorPerfilProps) {
  const idErro = `${name}-erro`

  return (
    <Grupo aria-describedby={erro ? idErro : undefined}>
      <Legenda>Como você quer usar o ChamaAqui?</Legenda>
      <Opcoes>
        {OPCOES.map((opcao) => (
          <Opcao key={opcao.valor} selecionada={valor === opcao.valor}>
            <EntradaOculta
              type="radio"
              name={name}
              value={opcao.valor}
              checked={valor === opcao.valor}
              onChange={() => aoMudar(opcao.valor)}
            />
            <Icon name={opcao.icone} size="lg" />
            <TituloOpcao variant="subtitle2">{opcao.titulo}</TituloOpcao>
            <DescricaoOpcao variant="caption">{opcao.descricao}</DescricaoOpcao>
          </Opcao>
        ))}
      </Opcoes>
      {erro && (
        <FormHelperText id={idErro} error>
          {erro}
        </FormHelperText>
      )}
    </Grupo>
  )
}
