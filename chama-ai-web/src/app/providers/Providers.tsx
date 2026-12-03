import type { ReactNode } from 'react'
import { CssBaseline, ThemeProvider } from '@mui/material'
import { QueryClientProvider } from '@tanstack/react-query'
import { AuthProvider } from '../../modules/auth'
import { NotificacaoProvider } from '../../shared/components/Notificacao/NotificacaoProvider'
import { theme } from '../../theme'
import { queryClient } from './queryClient'

interface ProvidersProps {
  children: ReactNode
}

export function Providers({ children }: ProvidersProps) {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <QueryClientProvider client={queryClient}>
        <NotificacaoProvider>
          <AuthProvider>{children}</AuthProvider>
        </NotificacaoProvider>
      </QueryClientProvider>
    </ThemeProvider>
  )
}
