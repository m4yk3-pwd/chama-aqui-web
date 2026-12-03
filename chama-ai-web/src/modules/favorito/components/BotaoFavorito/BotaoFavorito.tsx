import { useLocation, useNavigate } from 'react-router'
import { interpretarErroApi } from '../../../../shared/api/erroApi'
import { useNotificacao } from '../../../../shared/hooks/useNotificacao'
import { Icon } from '../../../../theme'
import { useAuth } from '../../../auth'
import { useAlternarFavorito } from '../../hooks/useAlternarFavorito'
import { useIdsFavoritos } from '../../hooks/useIdsFavoritos'
import { Botao } from './BotaoFavoritoStyles'

interface BotaoFavoritoProps {
  prestadorId: string
  nomeProfissional: string
}

export function BotaoFavorito({ prestadorId, nomeProfissional }: BotaoFavoritoProps) {
  const { usuario, carregandoSessao } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()
  const { notificar } = useNotificacao()
  const idsFavoritos = useIdsFavoritos()
  const alternarFavorito = useAlternarFavorito()

  if (carregandoSessao || (usuario && usuario.perfil !== 'CLIENTE')) {
    return null
  }

  const favoritado = idsFavoritos.data?.has(prestadorId) ?? false

  const alternar = () => {
    if (!usuario) {
      navigate('/entrar', { state: { de: `${location.pathname}${location.search}` } })
      return
    }

    const favoritar = !favoritado
    alternarFavorito.mutate(
      { prestadorId, favoritar },
      {
        onSuccess: () =>
          notificar({
            mensagem: favoritar
              ? `${nomeProfissional} foi adicionado aos favoritos.`
              : `${nomeProfissional} foi removido dos favoritos.`,
          }),
        onError: (erro) => notificar({ mensagem: interpretarErroApi(erro).mensagem, tipo: 'erro' }),
      },
    )
  }

  return (
    <Botao
      favoritado={favoritado}
      onClick={alternar}
      aria-pressed={favoritado}
      aria-label={`Favoritar ${nomeProfissional}`}
    >
      <Icon name="favorito" />
    </Botao>
  )
}
