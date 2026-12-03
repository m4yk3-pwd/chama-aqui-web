import type { ReactNode } from 'react'
import { Tab, Tabs } from '@mui/material'
import { AreaAbas, PainelAba } from './AbasSolicitacoesStyles'

interface OpcaoAba {
  valor: string
  rotulo: string
}

interface AbasSolicitacoesProps {
  abas: readonly OpcaoAba[]
  valor: string
  rotulo: string
  buscando: boolean
  esmaecido: boolean
  aoMudar: (valor: string) => void
  children: ReactNode
}

export function AbasSolicitacoes({
  abas,
  valor,
  rotulo,
  buscando,
  esmaecido,
  aoMudar,
  children,
}: AbasSolicitacoesProps) {
  return (
    <>
      <AreaAbas>
        <Tabs
          value={valor}
          onChange={(_, novoValor: string) => aoMudar(novoValor)}
          variant="scrollable"
          allowScrollButtonsMobile
          aria-label={rotulo}
        >
          {abas.map((opcao) => (
            <Tab
              key={opcao.valor}
              value={opcao.valor}
              label={opcao.rotulo}
              id={`aba-${opcao.valor}`}
              aria-controls={`painel-${opcao.valor}`}
            />
          ))}
        </Tabs>
      </AreaAbas>
      <PainelAba
        role="tabpanel"
        id={`painel-${valor}`}
        aria-labelledby={`aba-${valor}`}
        aria-busy={buscando}
        carregando={esmaecido}
      >
        {children}
      </PainelAba>
    </>
  )
}
