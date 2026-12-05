import { createBrowserRouter, Navigate } from 'react-router'
import { GestaoCategorias, GestaoUsuarios, HistoricoModeracao } from '../../modules/admin'
import { Cadastro, Login } from '../../modules/auth'
import { Inicio, ResultadosBusca } from '../../modules/busca'
import { Favoritos } from '../../modules/favorito'
import { EditarPerfil, PerfilPublico } from '../../modules/prestador'
import { MeusPedidos, SolicitacoesRecebidas } from '../../modules/solicitacao'
import { MinhaConta } from '../../modules/usuario'
import { LayoutAdmin } from '../layouts/LayoutAdmin/LayoutAdmin'
import { LayoutAutenticacao } from '../layouts/LayoutAutenticacao/LayoutAutenticacao'
import { LayoutPublico } from '../layouts/LayoutPublico/LayoutPublico'
import { RotaPorPerfil } from './RotaPorPerfil'
import { RotaPrivada } from './RotaPrivada'
import { RotaVisitante } from './RotaVisitante'

export const router = createBrowserRouter([
  {
    element: <LayoutPublico />,
    children: [
      { path: '/', element: <Inicio /> },
      { path: '/buscar', element: <ResultadosBusca /> },
      { path: '/prestadores/:id', element: <PerfilPublico /> },
      {
        element: <RotaPrivada />,
        children: [
          { path: '/minha-conta', element: <MinhaConta /> },
          {
            element: <RotaPorPerfil perfis={['CLIENTE']} />,
            children: [
              { path: '/meus-pedidos', element: <MeusPedidos /> },
              { path: '/favoritos', element: <Favoritos /> },
            ],
          },
          {
            element: <RotaPorPerfil perfis={['PRESTADOR']} />,
            children: [
              { path: '/prestador/perfil', element: <EditarPerfil /> },
              { path: '/prestador/solicitacoes', element: <SolicitacoesRecebidas /> },
            ],
          },
          {
            element: <RotaPorPerfil perfis={['ADMINISTRADOR']} />,
            children: [
              {
                element: <LayoutAdmin />,
                children: [
                  { path: '/admin', element: <Navigate to="/admin/usuarios" replace /> },
                  { path: '/admin/usuarios', element: <GestaoUsuarios /> },
                  { path: '/admin/categorias', element: <GestaoCategorias /> },
                  { path: '/admin/moderacao', element: <HistoricoModeracao /> },
                ],
              },
            ],
          },
        ],
      },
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
