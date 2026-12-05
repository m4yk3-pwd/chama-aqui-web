import { useState } from 'react'
import { Button } from '@mui/material'
import { interpretarErroApi } from '../../../../shared/api/erroApi'
import { DialogoConfirmacao } from '../../../../shared/components/DialogoConfirmacao/DialogoConfirmacao'
import { EstadoErro } from '../../../../shared/components/EstadoErro/EstadoErro'
import { EstadoVazio } from '../../../../shared/components/EstadoVazio/EstadoVazio'
import { IndicadorCarregando } from '../../../../shared/components/IndicadorCarregando/IndicadorCarregando'
import { Paginacao } from '../../../../shared/components/Paginacao/Paginacao'
import { SeloStatus } from '../../../../shared/components/SeloStatus/SeloStatus'
import { useAbaPaginada } from '../../../../shared/hooks/useAbaPaginada'
import { useNotificacao } from '../../../../shared/hooks/useNotificacao'
import { Icon } from '../../../../theme'
import { IconeCategoria, type Categoria } from '../../../categoria'
import { CardGestao } from '../../components/CardGestao/CardGestao'
import { DialogoCategoria } from '../../components/DialogoCategoria/DialogoCategoria'
import { MarcadorIcone } from '../../components/MarcadorIcone/MarcadorIcone'
import { useAlterarStatusCategoria } from '../../hooks/useAlterarStatusCategoria'
import { useCategoriasGerenciadas } from '../../hooks/useCategoriasGerenciadas'
import { useSalvarCategoria } from '../../hooks/useSalvarCategoria'
import type { CategoriaRequest } from '../../types'
import { Conteudo, Descricao, Lista, Resumo, Topo } from './GestaoCategoriasStyles'

const ABA_UNICA = [{ valor: 'todas' }] as const

interface EdicaoAtiva {
  categoria: Categoria | null
  aberto: boolean
  versao: number
}

interface DesativacaoAtiva {
  categoria: Categoria
  aberto: boolean
}

export function GestaoCategorias() {
  const { notificar } = useNotificacao()
  const { pagina, mudarPagina } = useAbaPaginada(ABA_UNICA)
  const categorias = useCategoriasGerenciadas(pagina)
  const salvarCategoria = useSalvarCategoria()
  const alterarStatus = useAlterarStatusCategoria()
  const [edicao, setEdicao] = useState<EdicaoAtiva | null>(null)
  const [desativacao, setDesativacao] = useState<DesativacaoAtiva | null>(null)

  const abrirEdicao = (categoria: Categoria | null) =>
    setEdicao((atual) => ({ categoria, aberto: true, versao: (atual?.versao ?? 0) + 1 }))

  const fecharEdicao = () => setEdicao((atual) => atual && { ...atual, aberto: false })

  const salvar = async (dados: CategoriaRequest) => {
    const criando = !edicao?.categoria
    await salvarCategoria.mutateAsync({ id: edicao?.categoria?.id ?? null, dados })
    fecharEdicao()
    notificar({ mensagem: criando ? 'Categoria criada.' : 'Categoria atualizada.' })
  }

  const fecharDesativacao = () => setDesativacao((atual) => atual && { ...atual, aberto: false })

  const mudarStatus = (categoria: Categoria, ativar: boolean) =>
    alterarStatus.mutate(
      { id: categoria.id, ativar },
      {
        onSuccess: () => {
          fecharDesativacao()
          notificar({ mensagem: ativar ? `${categoria.nome} reativada.` : `${categoria.nome} desativada.` })
        },
        onError: (erro) => notificar({ mensagem: interpretarErroApi(erro).mensagem, tipo: 'erro' }),
      },
    )

  const conteudo = () => {
    if (categorias.isPending) {
      return <IndicadorCarregando rotulo="Carregando categorias" />
    }

    if (categorias.isError) {
      return <EstadoErro erro={categorias.error} aoTentarNovamente={() => categorias.refetch()} />
    }

    if (categorias.data.content.length === 0) {
      return (
        <EstadoVazio
          icone="categorias"
          titulo="Nenhuma categoria cadastrada"
          descricao="Crie a primeira categoria para os prestadores poderem se cadastrar nela."
        />
      )
    }

    return (
      <>
        <Lista aria-busy={categorias.isFetching} esmaecida={categorias.isPlaceholderData}>
          {categorias.data.content.map((categoria) => (
            <li key={categoria.id}>
              <CardGestao
                midia={
                  <MarcadorIcone>
                    <IconeCategoria categoria={categoria} />
                  </MarcadorIcone>
                }
                titulo={categoria.nome}
                subtitulo={categoria.slug}
                selo={
                  categoria.ativa ? (
                    <SeloStatus tom="concluida" icone="check" rotulo="Ativa" />
                  ) : (
                    <SeloStatus tom="cancelada" icone="olhoFechado" rotulo="Inativa" />
                  )
                }
                acoes={
                  <>
                    <Button
                      variant="text"
                      size="small"
                      onClick={() => abrirEdicao(categoria)}
                      startIcon={<Icon name="editar" size="sm" />}
                    >
                      Editar
                    </Button>
                    {categoria.ativa ? (
                      <Button
                        variant="outlined"
                        size="small"
                        color="error"
                        onClick={() => setDesativacao({ categoria, aberto: true })}
                        startIcon={<Icon name="olhoFechado" size="sm" />}
                      >
                        Desativar
                      </Button>
                    ) : (
                      <Button
                        variant="outlined"
                        size="small"
                        loading={alterarStatus.isPending && alterarStatus.variables?.id === categoria.id}
                        onClick={() => mudarStatus(categoria, true)}
                        startIcon={<Icon name="olho" size="sm" />}
                      >
                        Reativar
                      </Button>
                    )}
                  </>
                }
              >
                {categoria.descricao && <Descricao variant="body2">{categoria.descricao}</Descricao>}
              </CardGestao>
            </li>
          ))}
        </Lista>
        <Paginacao
          pagina={categorias.data.page.number}
          totalPaginas={categorias.data.page.totalPages}
          aoMudar={mudarPagina}
        />
      </>
    )
  }

  return (
    <Conteudo>
      <Topo>
        <Resumo variant="body2">
          {categorias.data
            ? `${categorias.data.page.totalElements} categorias, incluindo as inativas`
            : 'Categorias de serviço da plataforma'}
        </Resumo>
        <Button onClick={() => abrirEdicao(null)} startIcon={<Icon name="adicionar" size="sm" />}>
          Nova categoria
        </Button>
      </Topo>

      {conteudo()}

      {edicao && (
        <DialogoCategoria
          key={edicao.versao}
          aberto={edicao.aberto}
          categoria={edicao.categoria}
          salvando={salvarCategoria.isPending}
          aoSalvar={salvar}
          aoFechar={fecharEdicao}
        />
      )}

      {desativacao && (
        <DialogoConfirmacao
          key={desativacao.categoria.id}
          aberto={desativacao.aberto}
          titulo="Desativar categoria?"
          subtitulo={desativacao.categoria.nome}
          descricao="A categoria deixa de aparecer para os visitantes e não pode mais ser escolhida pelos prestadores. Dá para reativá-la depois."
          rotuloConfirmar="Desativar"
          destrutivo
          confirmando={alterarStatus.isPending}
          aoConfirmar={() => mudarStatus(desativacao.categoria, false)}
          aoFechar={fecharDesativacao}
        />
      )}
    </Conteudo>
  )
}
