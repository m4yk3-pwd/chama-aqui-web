import { Typography } from '@mui/material'
import { Conteudo, Subtitulo } from './InicioStyles'

export function Inicio() {
  return (
    <Conteudo>
      <Typography variant="h1">Encontre quem resolve perto de você.</Typography>
      <Subtitulo>Profissionais de confiança, da sua cidade.</Subtitulo>
    </Conteudo>
  )
}
