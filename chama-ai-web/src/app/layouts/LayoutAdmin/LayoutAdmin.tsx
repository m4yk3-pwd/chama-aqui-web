import { Tab, Tabs } from '@mui/material'
import { Link, Outlet, useLocation } from 'react-router'
import { Icon } from '../../../theme'
import { AreaNavegacao, Cabecalho, Pagina, Sobretitulo, Titulo } from './LayoutAdminStyles'

const SECOES = [
  { caminho: '/admin/usuarios', rotulo: 'Usuários', titulo: 'Usuários' },
  { caminho: '/admin/categorias', rotulo: 'Categorias', titulo: 'Categorias de serviço' },
  { caminho: '/admin/moderacao', rotulo: 'Moderação', titulo: 'Histórico de moderação' },
] as const

export function LayoutAdmin() {
  const { pathname } = useLocation()
  const secaoAtual = SECOES.find((secao) => pathname.startsWith(secao.caminho)) ?? SECOES[0]

  return (
    <Pagina>
      <Cabecalho>
        <Sobretitulo variant="caption">
          <Icon name="administracao" size="sm" />
          Administração
        </Sobretitulo>
        <Titulo variant="h2" component="h1">
          {secaoAtual.titulo}
        </Titulo>
      </Cabecalho>
      <AreaNavegacao aria-label="Administração">
        <Tabs value={secaoAtual.caminho} variant="scrollable" allowScrollButtonsMobile>
          {SECOES.map((secao) => (
            <Tab
              key={secao.caminho}
              value={secao.caminho}
              label={secao.rotulo}
              component={Link}
              to={secao.caminho}
              aria-current={secao.caminho === secaoAtual.caminho ? 'page' : undefined}
            />
          ))}
        </Tabs>
      </AreaNavegacao>
      <Outlet />
    </Pagina>
  )
}
