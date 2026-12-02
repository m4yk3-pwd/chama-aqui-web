import { Button } from '@mui/material'
import { Icon } from '../../../theme'
import { interpretarErroApi } from '../../api/erroApi'
import { EstadoVazio } from '../EstadoVazio/EstadoVazio'

interface EstadoErroProps {
  erro: unknown
  aoTentarNovamente: () => void
  titulo?: string
}

export function EstadoErro({
  erro,
  aoTentarNovamente,
  titulo = 'Não foi possível carregar',
}: EstadoErroProps) {
  return (
    <EstadoVazio
      papel="alert"
      icone="alerta"
      titulo={titulo}
      descricao={interpretarErroApi(erro).mensagem}
      acao={
        <Button
          variant="outlined"
          onClick={aoTentarNovamente}
          startIcon={<Icon name="tentarNovamente" size="sm" />}
        >
          Tentar de novo
        </Button>
      }
    />
  )
}
