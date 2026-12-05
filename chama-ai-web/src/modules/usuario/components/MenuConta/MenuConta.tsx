import { useState, type MouseEvent } from 'react'
import { IconButton, ListItemIcon, Menu, MenuItem } from '@mui/material'
import { Link, useNavigate } from 'react-router'
import { AvatarIniciais } from '../../../../shared/components/AvatarIniciais/AvatarIniciais'
import { Icon } from '../../../../theme'
import { useAuth } from '../../../auth'
import { useMinhaConta } from '../../hooks/useMinhaConta'
import { EmailConta, IdentificacaoConta, NomeConta } from './MenuContaStyles'

const ID_MENU = 'menu-conta'

export function MenuConta() {
  const { usuario, sair } = useAuth()
  const minhaConta = useMinhaConta()
  const navigate = useNavigate()
  const [ancora, setAncora] = useState<HTMLElement | null>(null)
  const aberto = !!ancora

  if (!usuario) {
    return null
  }

  const nome = minhaConta.data?.nome ?? usuario.email
  const email = minhaConta.data?.email ?? usuario.email

  const abrir = (evento: MouseEvent<HTMLElement>) => setAncora(evento.currentTarget)
  const fechar = () => setAncora(null)

  const aoSair = async () => {
    fechar()
    await sair()
    navigate('/')
  }

  return (
    <>
      <IconButton
        onClick={abrir}
        aria-label="Abrir menu da conta"
        aria-controls={aberto ? ID_MENU : undefined}
        aria-haspopup="menu"
        aria-expanded={aberto}
      >
        <AvatarIniciais nome={nome} fotoUrl={minhaConta.data?.fotoUrl ?? null} tamanho="sm" />
      </IconButton>
      <Menu
        id={ID_MENU}
        anchorEl={ancora}
        open={aberto}
        onClose={fechar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        <IdentificacaoConta>
          <NomeConta variant="subtitle2">{nome}</NomeConta>
          <EmailConta variant="caption">{email}</EmailConta>
        </IdentificacaoConta>
        {usuario.perfil === 'CLIENTE' && [
          <MenuItem key="pedidos" component={Link} to="/meus-pedidos" onClick={fechar}>
            <ListItemIcon>
              <Icon name="pedidos" size="sm" />
            </ListItemIcon>
            Meus pedidos
          </MenuItem>,
          <MenuItem key="favoritos" component={Link} to="/favoritos" onClick={fechar}>
            <ListItemIcon>
              <Icon name="favorito" size="sm" />
            </ListItemIcon>
            Favoritos
          </MenuItem>,
        ]}
        {usuario.perfil === 'PRESTADOR' && [
          <MenuItem key="perfil-profissional" component={Link} to="/prestador/perfil" onClick={fechar}>
            <ListItemIcon>
              <Icon name="experiencia" size="sm" />
            </ListItemIcon>
            Meu perfil profissional
          </MenuItem>,
          <MenuItem key="solicitacoes" component={Link} to="/prestador/solicitacoes" onClick={fechar}>
            <ListItemIcon>
              <Icon name="pedidos" size="sm" />
            </ListItemIcon>
            Solicitações recebidas
          </MenuItem>,
        ]}
        {usuario.perfil === 'ADMINISTRADOR' && [
          <MenuItem key="admin-usuarios" component={Link} to="/admin/usuarios" onClick={fechar}>
            <ListItemIcon>
              <Icon name="usuarios" size="sm" />
            </ListItemIcon>
            Usuários
          </MenuItem>,
          <MenuItem key="admin-categorias" component={Link} to="/admin/categorias" onClick={fechar}>
            <ListItemIcon>
              <Icon name="categorias" size="sm" />
            </ListItemIcon>
            Categorias
          </MenuItem>,
          <MenuItem key="admin-moderacao" component={Link} to="/admin/moderacao" onClick={fechar}>
            <ListItemIcon>
              <Icon name="historico" size="sm" />
            </ListItemIcon>
            Moderação
          </MenuItem>,
        ]}
        <MenuItem component={Link} to="/minha-conta" onClick={fechar}>
          <ListItemIcon>
            <Icon name="perfil" size="sm" />
          </ListItemIcon>
          Minha conta
        </MenuItem>
        <MenuItem onClick={aoSair}>
          <ListItemIcon>
            <Icon name="sair" size="sm" />
          </ListItemIcon>
          Sair
        </MenuItem>
      </Menu>
    </>
  )
}
