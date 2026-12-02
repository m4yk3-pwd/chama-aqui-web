import { Icon, icons, type IconName, type IconProps } from '../../../../theme'
import type { Categoria } from '../../types'

const ICONE_POR_SLUG: Record<string, IconName> = {
  'aulas-e-educacao': 'aulas',
  automotivo: 'automotivo',
  'beleza-e-bem-estar': 'beleza',
  'casa-e-manutencao': 'reformas',
  limpeza: 'limpeza',
  tecnologia: 'tecnologia',
}

function ehNomeDeIcone(nome: string | null): nome is IconName {
  return nome !== null && nome in icons
}

function iconeDaCategoria(categoria: Pick<Categoria, 'icone' | 'slug'>): IconName {
  if (ehNomeDeIcone(categoria.icone)) {
    return categoria.icone
  }
  return ICONE_POR_SLUG[categoria.slug] ?? 'categorias'
}

interface IconeCategoriaProps extends Omit<IconProps, 'name'> {
  categoria: Pick<Categoria, 'icone' | 'slug'>
}

export function IconeCategoria({ categoria, ...props }: IconeCategoriaProps) {
  return <Icon name={iconeDaCategoria(categoria)} {...props} />
}
