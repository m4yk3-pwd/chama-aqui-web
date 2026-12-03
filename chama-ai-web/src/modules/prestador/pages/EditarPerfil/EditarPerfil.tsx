import { useState } from 'react'
import { Alert, Button } from '@mui/material'
import { Link } from 'react-router'
import { interpretarErroApi } from '../../../../shared/api/erroApi'
import { DialogoConfirmacao } from '../../../../shared/components/DialogoConfirmacao/DialogoConfirmacao'
import { EstadoErro } from '../../../../shared/components/EstadoErro/EstadoErro'
import { IndicadorCarregando } from '../../../../shared/components/IndicadorCarregando/IndicadorCarregando'
import { Secao } from '../../../../shared/components/Secao/Secao'
import { useNotificacao } from '../../../../shared/hooks/useNotificacao'
import { campoImagem } from '../../../../shared/utils/validacao'
import { Icon } from '../../../../theme'
import { useCategorias } from '../../../categoria'
import { useMinhaConta } from '../../../usuario'
import { DialogoNovaFoto } from '../../components/DialogoNovaFoto/DialogoNovaFoto'
import { FormularioPerfilPrestador } from '../../components/FormularioPerfilPrestador/FormularioPerfilPrestador'
import { PortfolioEditavel } from '../../components/PortfolioEditavel/PortfolioEditavel'
import { useAdicionarFotoPortfolio } from '../../hooks/useAdicionarFotoPortfolio'
import { useMeuPerfilPrestador } from '../../hooks/useMeuPerfilPrestador'
import { useRemoverFotoPortfolio } from '../../hooks/useRemoverFotoPortfolio'
import { useSalvarMeuPerfil } from '../../hooks/useSalvarMeuPerfil'
import { useTiposContato } from '../../hooks/useTiposContato'
import { LIMITES_PERFIL } from '../../schemas/perfilPrestadorSchema'
import type { FotoPrestador, PerfilPrestadorRequest } from '../../types'
import { Cabecalho, Pagina, SemPortfolio, Titulo } from './EditarPerfilStyles'

interface FotoPendente {
  arquivo: File
  aberto: boolean
}

export function EditarPerfil() {
  const { notificar } = useNotificacao()
  const meuPerfil = useMeuPerfilPrestador()
  const categorias = useCategorias()
  const tiposContato = useTiposContato()
  const minhaConta = useMinhaConta()
  const salvarPerfil = useSalvarMeuPerfil()
  const adicionarFoto = useAdicionarFotoPortfolio()
  const removerFoto = useRemoverFotoPortfolio()
  const [fotoPendente, setFotoPendente] = useState<FotoPendente | null>(null)
  const [fotoParaRemover, setFotoParaRemover] = useState<FotoPrestador | null>(null)

  const consultas = [meuPerfil, categorias, tiposContato]
  const perfil = meuPerfil.data ?? null

  const salvar = async (dados: PerfilPrestadorRequest) => {
    const salvo = await salvarPerfil.mutateAsync(dados)
    notificar({
      mensagem: perfil ? 'Perfil salvo.' : 'Perfil criado! Agora clientes podem encontrar você na busca.',
    })
    return salvo
  }

  const aoSelecionarFoto = (arquivo: File) => {
    const validacao = campoImagem.safeParse(arquivo)
    if (!validacao.success) {
      notificar({ mensagem: validacao.error.issues[0].message, tipo: 'erro' })
      return
    }
    setFotoPendente({ arquivo, aberto: true })
  }

  const enviarFoto = async (textoAlternativo: string | null) => {
    if (!fotoPendente) {
      return
    }
    await adicionarFoto.mutateAsync({ arquivo: fotoPendente.arquivo, textoAlternativo })
    setFotoPendente((atual) => atual && { ...atual, aberto: false })
    notificar({ mensagem: 'Foto adicionada ao portfólio.' })
  }

  const confirmarRemocaoFoto = () => {
    if (!fotoParaRemover) {
      return
    }
    removerFoto.mutate(fotoParaRemover.id, {
      onSuccess: () => notificar({ mensagem: 'Foto removida.' }),
      onError: (erro) => notificar({ mensagem: interpretarErroApi(erro).mensagem, tipo: 'erro' }),
      onSettled: () => setFotoParaRemover(null),
    })
  }

  const conteudo = () => {
    if (consultas.some((consulta) => consulta.isPending)) {
      return <IndicadorCarregando rotulo="Carregando seu perfil profissional" />
    }

    const consultaComErro = consultas.find((consulta) => consulta.isError)
    if (consultaComErro) {
      return (
        <EstadoErro
          erro={consultaComErro.error}
          aoTentarNovamente={() => consultas.filter((consulta) => consulta.isError).forEach((consulta) => consulta.refetch())}
        />
      )
    }

    return (
      <>
        {perfil ? (
          <Alert severity="success" icon={<Icon name="checkCirculo" />}>
            Seu perfil tem o necessário para aparecer na busca: categoria, cidade de atuação e contato.
          </Alert>
        ) : (
          <Alert severity="info">
            Seu perfil ainda não foi criado. Para aparecer na busca, informe ao menos uma categoria, uma cidade
            onde você atende e uma forma de contato.
          </Alert>
        )}

        <FormularioPerfilPrestador
          key={perfil?.id ?? 'novo'}
          perfil={perfil}
          nomeSugerido={minhaConta.data?.nome ?? ''}
          categorias={categorias.data ?? []}
          tiposContato={tiposContato.data ?? []}
          salvando={salvarPerfil.isPending}
          aoSalvar={salvar}
        />

        <Secao titulo="Portfólio" descricao="Fotos dos seus trabalhos. Elas aparecem na aba Fotos do seu perfil.">
          {perfil ? (
            <PortfolioEditavel
              fotos={perfil.fotos}
              maximo={LIMITES_PERFIL.fotos}
              removendoId={removerFoto.isPending ? (fotoParaRemover?.id ?? null) : null}
              aoSelecionarArquivo={aoSelecionarFoto}
              aoRemover={setFotoParaRemover}
            />
          ) : (
            <SemPortfolio variant="body2">Crie seu perfil para poder adicionar fotos.</SemPortfolio>
          )}
        </Secao>
      </>
    )
  }

  return (
    <Pagina>
      <Cabecalho>
        <Titulo variant="h2" component="h1">
          Meu perfil profissional
        </Titulo>
        {perfil && (
          <Button
            variant="outlined"
            size="small"
            component={Link}
            to={`/prestadores/${perfil.id}`}
            startIcon={<Icon name="olho" size="sm" />}
          >
            Ver como cliente
          </Button>
        )}
      </Cabecalho>

      {conteudo()}

      {fotoPendente && (
        <DialogoNovaFoto
          aberto={fotoPendente.aberto}
          arquivo={fotoPendente.arquivo}
          enviando={adicionarFoto.isPending}
          aoEnviar={enviarFoto}
          aoFechar={() => setFotoPendente((atual) => atual && { ...atual, aberto: false })}
        />
      )}

      <DialogoConfirmacao
        aberto={!!fotoParaRemover}
        titulo="Remover foto?"
        descricao="A foto sai do seu portfólio e não pode ser recuperada."
        rotuloConfirmar="Remover foto"
        destrutivo
        confirmando={removerFoto.isPending}
        aoConfirmar={confirmarRemocaoFoto}
        aoFechar={() => setFotoParaRemover(null)}
      />
    </Pagina>
  )
}
