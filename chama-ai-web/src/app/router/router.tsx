import { createBrowserRouter, Navigate } from 'react-router'
import { Cadastro, Login } from '../../modules/auth'
import { Inicio } from '../../modules/busca'
import { LayoutAutenticacao } from '../layouts/LayoutAutenticacao/LayoutAutenticacao'
import { LayoutPublico } from '../layouts/LayoutPublico/LayoutPublico'
import { RotaVisitante } from './RotaVisitante'

export const router = createBrowserRouter([
  {
    element: <LayoutPublico />,
    children: [{ path: '/', element: <Inicio /> }],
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
