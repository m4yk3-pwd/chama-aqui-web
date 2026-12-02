import { RouterProvider } from 'react-router'
import { Providers } from './providers/Providers'
import { router } from './router/router'

export function App() {
  return (
    <Providers>
      <RouterProvider router={router} />
    </Providers>
  )
}
