import { createBrowserRouter, Navigate } from 'react-router'
import { Cadastro, Login } from '../../modules/auth'
import { Inicio, ResultadosBusca } from '../../modules/busca'
import { LayoutAutenticacao } from '../layouts/LayoutAutenticacao/LayoutAutenticacao'
import { LayoutPublico } from '../layouts/LayoutPublico/LayoutPublico'
import { RotaVisitante } from './RotaVisitante'

export const router = createBrowserRouter([
  {
    element: <LayoutPublico />,
    children: [
      { path: '/', element: <Inicio /> },
      { path: '/buscar', element: <ResultadosBusca /> },
    ],
  },
  {
    element: <RotaVisitante />,
    children: [
      {
        element: <LayoutAutenticacao />,
        children: [
          { path: '/entrar', element: <Login /> },
          { path: '/cadastro', element: <Cadastro /> },
        ],
      },
    ],
  },
  { path: '*', element: <Navigate to="/" replace /> },
])
