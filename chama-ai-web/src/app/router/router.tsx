import { createBrowserRouter, Navigate } from 'react-router'
import { Login } from '../../modules/auth'
import { Inicio } from '../../modules/busca'
import { LayoutAutenticacao } from '../layouts/LayoutAutenticacao/LayoutAutenticacao'
import { RotaVisitante } from './RotaVisitante'

export const router = createBrowserRouter([
  { path: '/', element: <Inicio /> },
  {
    element: <RotaVisitante />,
    children: [
      {
        element: <LayoutAutenticacao />,
        children: [
          { path: '/entrar', element: <Login /> },
        ],
      },
    ],
  },
  { path: '*', element: <Navigate to="/" replace /> },
])
