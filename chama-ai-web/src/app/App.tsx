import { Button, Chip, Typography } from '@mui/material'
import { Icon } from '../theme'
import logo from '../assets/brand/ChamaAqui_logo.svg'
import { Highlight, Logo, Page, Row } from './AppStyles'

function App() {
  return (
    <Page>
      <Logo src={logo} alt="ChamaAqui" />
      <Typography variant="h1">Encontre quem resolve perto de você.</Typography>
      <Typography color="text.secondary">Profissionais de confiança, da sua cidade.</Typography>
      <Highlight variant="handwritten">Feito por gente daqui!</Highlight>
      <Row>
        <Button startIcon={<Icon name="buscar" />}>Botão primário</Button>
        <Button color="secondary">Secundário</Button>
        <Button variant="outlined">Contorno</Button>
      </Row>
      <Row>
        <Chip color="success" label="Concluída" icon={<Icon name="check" size="sm" />} />
        <Chip color="warning" label="Pendente" />
        <Chip color="error" label="Recusada" />
        <Chip color="secondary" label="Verificado" />
      </Row>
      <Row>
        <Icon name="inicio" color="primary" />
        <Icon name="favorito" color="primary" />
        <Icon name="verificado" color="secondary" />
        <Icon name="avaliacao" color="accent" />
      </Row>
    </Page>
  )
}

export default App
