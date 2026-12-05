export const SPACING_UNIT = 8;

export const space = {
  xxs: 0.5,
  xs: 1,
  sm: 1.5,
  md: 2,
  lg: 3,
  xl: 4,
  xxl: 6,
  xxxl: 8,
} as const;

export const radius = {
  xs: 4,
  sm: 8,
  md: 10,
  lg: 12,
  xl: 16,
  xxl: 24,
  pill: 999,
} as const;

export const shadows = {
  none: 'none',
  sm: '0 1px 2px rgba(42, 28, 23, 0.06)',
  md: '0 4px 12px rgba(42, 28, 23, 0.08)',
  lg: '0 12px 32px rgba(42, 28, 23, 0.12)',
} as const;

export const sizes = {
  headerHeight: 64,
  bottomNavHeight: 64,
  sidebarWidth: 240,
  containerMaxWidth: 1200,
  logoWidth: 280,
  logoCabecalhoWidth: 148,
  formularioWidth: 440,
  campoUfWidth: 96,
  campoTipoContatoWidth: 160,
  cardPrestadorMinWidth: 260,
  cardCategoriaMinWidth: 128,
  filtrosWidth: 280,
  perfilWidth: 880,
  capaPerfilHeight: 112,
  alturaIlustracaoHero: 360,
  respiroIlustracaoHero: 168,
  respiroIlustracaoHeroDesktop: 200,
  fotoGaleriaMinWidth: 160,
  previaFotoMaxHeight: 320,
  rotuloInformacaoWidth: 160,
  avatar: { sm: 32, md: 48, lg: 64, xl: 96 },
  icon: { sm: 16, md: 20, lg: 24, xl: 32 },
  input: { sm: 36, md: 44, lg: 52 },
} as const;

export const breakpoints = {
  xs: 0,
  sm: 600,
  md: 900,
  lg: 1200,
  xl: 1536,
} as const;
