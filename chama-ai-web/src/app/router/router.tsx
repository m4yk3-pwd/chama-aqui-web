import { createBrowserRouter, Navigate } from 'react-router'
import { Inicio } from '../../modules/busca'

export const router = createBrowserRouter([
  { path: '/', element: <Inicio /> },
  { path: '*', element: <Navigate to="/" replace /> },
])
