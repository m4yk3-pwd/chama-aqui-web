import { Button, Typography } from '@mui/material'
import { Link } from 'react-router'
import logo from '../../../../assets/brand/ChamaAqui_logo.svg'
import { useAuth } from '../../../auth'
import { Acoes, Cabecalho, Conteudo, EmailUsuario, LinkLogo, Logo } from './InicioStyles'

export function Inicio() {
  const { usuario, sair } = useAuth()

  return (
    <>
      <Cabecalho>
        <LinkLogo to="/" aria-label="ChamaAqui, página inicial">
          <Logo src={logo} alt="" />
        </LinkLogo>
        <Acoes aria-label="Conta">
          {usuario ? (
            <>
              <EmailUsuario variant="body2">{usuario.email}</EmailUsuario>
              <Button variant="outlined" size="small" onClick={sair}>
                Sair
              </Button>
            </>
          ) : (
            <>
              <Button variant="text" size="small" component={Link} to="/entrar">
                Entrar
              </Button>
              <Button size="small" component={Link} to="/cadastro">
                Cadastrar
              </Button>
            </>
          )}
        </Acoes>
      </Cabecalho>
      <Conteudo>
        <Typography variant="h1">Encontre quem resolve perto de você.</Typography>
        <Typography color="text.secondary">Profissionais de confiança, da sua cidade.</Typography>
      </Conteudo>
    </>
  )
}
