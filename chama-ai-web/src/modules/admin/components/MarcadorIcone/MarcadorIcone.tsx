import type { ReactNode } from 'react'
import { Marcador } from './MarcadorIconeStyles'

interface MarcadorIconeProps {
  children: ReactNode
}

export function MarcadorIcone({ children }: MarcadorIconeProps) {
  return <Marcador aria-hidden>{children}</Marcador>
}
