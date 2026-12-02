import { Button } from '@mui/material'
import { Link, Outlet, useLocation } from 'react-router'
import logo from '../../../assets/brand/ChamaAqui_logo.svg'
import { useAuth } from '../../../modules/auth'
import { MenuConta } from '../../../modules/usuario'
import { Icon } from '../../../theme'
import {
  AcoesVisitante,
  AreaConta,
  BotaoBuscaMobile,
  BotaoCadastrar,
  Cabecalho,
  Conteudo,
  ConteudoCabecalho,
  LinkLogo,
  LinkNavegacao,
  Logo,
  Navegacao,
  Pagina,
} from './LayoutPublicoStyles'

export function LayoutPublico() {
  const { usuario, carregandoSessao } = useAuth()
  const location = useLocation()
  const origem = { de: `${location.pathname}${location.search}` }

  return (
    <Pagina>
      <Cabecalho>
        <ConteudoCabecalho>
          <LinkLogo to="/" aria-label="ChamaAqui, página inicial">
            <Logo src={logo} alt="" />
          </LinkLogo>
          <Navegacao aria-label="Principal">
            <LinkNavegacao to="/" end>
              Início
            </LinkNavegacao>
            <LinkNavegacao to="/buscar">Buscar profissionais</LinkNavegacao>
            {!usuario && (
              <LinkNavegacao to="/cadastro?perfil=prestador">Seja um prestador</LinkNavegacao>
            )}
          </Navegacao>
          <AreaConta>
            <BotaoBuscaMobile component={Link} to="/buscar" aria-label="Buscar profissionais">
              <Icon name="buscar" />
            </BotaoBuscaMobile>
            {!carregandoSessao &&
              (usuario ? (
                <MenuConta />
              ) : (
                <AcoesVisitante>
                  <Button variant="text" size="small" component={Link} to="/entrar" state={origem}>
                    Entrar
                  </Button>
                  <BotaoCadastrar size="small" component={Link} to="/cadastro" state={origem}>
                    Cadastrar
                  </BotaoCadastrar>
                </AcoesVisitante>
              ))}
          </AreaConta>
        </ConteudoCabecalho>
      </Cabecalho>
      <Conteudo>
        <Outlet />
      </Conteudo>
    </Pagina>
  )
}
