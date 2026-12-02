import { DIAS_SEMANA, ROTULO_DIA_SEMANA, type Disponibilidade, type PerfilPrestador } from '../../types'
import { ItemInformacao } from '../ItemInformacao/ItemInformacao'
import { ListaContatos } from '../ListaContatos/ListaContatos'
import { Apresentacao, Container, Informacoes, SemApresentacao } from './SobrePrestadorStyles'

function formatarHora(hora: string) {
  return hora.slice(0, 5)
}

function descreverDisponibilidades(disponibilidades: Disponibilidade[]) {
  return DIAS_SEMANA.map((dia) => {
    const faixas = disponibilidades
      .filter((disponibilidade) => disponibilidade.dia === dia)
      .sort((a, b) => a.horaInicio.localeCompare(b.horaInicio))
      .map((faixa) => `${formatarHora(faixa.horaInicio)}–${formatarHora(faixa.horaFim)}`)
    return { dia, faixas }
  }).filter(({ faixas }) => faixas.length > 0)
}

interface SobrePrestadorProps {
  perfil: PerfilPrestador
}

export function SobrePrestador({ perfil }: SobrePrestadorProps) {
  const disponibilidades = descreverDisponibilidades(perfil.disponibilidades)
  const regioes = perfil.regioesAtuacao.map((cidade) => `${cidade.nome} (${cidade.uf})`).join(', ')

  return (
    <Container>
      {perfil.descricao ? (
        <Apresentacao>{perfil.descricao}</Apresentacao>
      ) : (
        <SemApresentacao>O prestador ainda não escreveu uma apresentação.</SemApresentacao>
      )}
      <Informacoes>
        <ItemInformacao icone="cidade" rotulo="Atende em">
          {regioes}
          {perfil.raioAtendimentoKm !== null && ` · até ${perfil.raioAtendimentoKm} km`}
        </ItemInformacao>
        <ItemInformacao icone="agenda" rotulo="Disponibilidade">
          {disponibilidades.length === 0
            ? 'Não informada. Combine o horário diretamente com o prestador.'
            : disponibilidades.map(({ dia, faixas }) => (
                <span key={dia}>
                  {ROTULO_DIA_SEMANA[dia]}: {faixas.join(', ')}
                </span>
              ))}
        </ItemInformacao>
        <ItemInformacao icone="telefone" rotulo="Contato">
          <ListaContatos contatos={perfil.contatos} />
        </ItemInformacao>
      </Informacoes>
    </Container>
  )
}
