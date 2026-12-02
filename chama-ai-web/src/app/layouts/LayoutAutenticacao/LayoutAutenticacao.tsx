import { Outlet } from 'react-router'
import logo from '../../../assets/brand/ChamaAqui_logo.svg'
import logoFundoEscuro from '../../../assets/brand/ChamaAqui_logo_fundo_escuro.svg'
import {
  AreaFormulario,
  Assinatura,
  Cartao,
  Chamada,
  LinkLogoMobile,
  LogoMarca,
  LogoMobile,
  PainelMarca,
  Pagina,
  TextoMarca,
  TituloMarca,
} from './LayoutAutenticacaoStyles'

export function LayoutAutenticacao() {
  return (
    <Pagina>
      <PainelMarca>
        <LogoMarca src={logoFundoEscuro} alt="ChamaAqui" />
        <Chamada>
          <TituloMarca variant="h1">Quem resolve está mais perto do que você imagina.</TituloMarca>
          <TextoMarca>
            Conectamos moradores a prestadores da própria cidade, com avaliações reais e perfil
            verificado.
          </TextoMarca>
        </Chamada>
        <Assinatura variant="handwritten">Quem é daqui resolve aqui!</Assinatura>
      </PainelMarca>
      <AreaFormulario>
        <LinkLogoMobile to="/" aria-label="ChamaAqui, página inicial">
          <LogoMobile src={logo} alt="" />
        </LinkLogoMobile>
        <Cartao>
          <Outlet />
        </Cartao>
      </AreaFormulario>
    </Pagina>
  )
}
