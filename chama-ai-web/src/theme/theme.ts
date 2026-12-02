import { alpha, createTheme } from '@mui/material/styles';
import { colors } from './colors';
import { fontFamilies, fontWeights, typography } from './typography';
import { breakpoints, radius, shadows, SPACING_UNIT, sizes, space } from './spacing';

declare module '@mui/material/styles' {
  interface Palette {
    accent: Palette['primary'];
    neutral: Palette['primary'];
    status: typeof statusPalette;
  }
  interface PaletteOptions {
    accent?: PaletteOptions['primary'];
    neutral?: PaletteOptions['primary'];
    status?: typeof statusPalette;
  }
  interface TypeBackground {
    subtle: string;
    dark: string;
  }
  interface Theme {
    radius: typeof radius;
    elevation: typeof shadows;
    sizes: typeof sizes;
    space: typeof space;
    fontFamilies: typeof fontFamilies;
    fontWeights: typeof fontWeights;
  }
  interface ThemeOptions {
    radius?: typeof radius;
    elevation?: typeof shadows;
    sizes?: typeof sizes;
    space?: typeof space;
    fontFamilies?: typeof fontFamilies;
    fontWeights?: typeof fontWeights;
  }
  interface TypographyVariants {
    handwritten: React.CSSProperties;
  }
  interface TypographyVariantsOptions {
    handwritten?: React.CSSProperties;
  }
}

declare module '@mui/material/Typography' {
  interface TypographyPropsVariantOverrides {
    handwritten: true;
  }
}

declare module '@mui/material/Button' {
  interface ButtonPropsColorOverrides {
    accent: true;
    neutral: true;
  }
}

declare module '@mui/material/Chip' {
  interface ChipPropsColorOverrides {
    accent: true;
    neutral: true;
  }
}

const statusPalette = {
  concluida: { main: colors.sucesso, bg: colors.sucessoSuave },
  pendente: { main: colors.mostardaEscura, bg: colors.mostardaSuave },
  aceita: { main: colors.sucesso, bg: colors.sucessoSuave },
  recusada: { main: colors.erro, bg: colors.erroSuave },
  cancelada: { main: colors.textoSuave, bg: colors.borda },
  verificado: { main: colors.petroleo, bg: colors.petroleoSuave },
  destaque: { main: colors.terracota, bg: colors.terracotaSuave },
};

export const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: colors.terracota,
      dark: colors.terracotaEscura,
      light: colors.terracotaClara,
      contrastText: colors.branco,
    },
    secondary: {
      main: colors.petroleo,
      dark: colors.petroleoEscuro,
      light: colors.petroleoClaro,
      contrastText: colors.branco,
    },
    accent: {
      main: colors.mostarda,
      dark: colors.mostardaEscura,
      light: colors.mostardaSuave,
      contrastText: colors.texto,
    },
    neutral: {
      main: colors.textoSuave,
      dark: colors.texto,
      light: colors.borda,
      contrastText: colors.branco,
    },
    success: { main: colors.sucesso, light: colors.sucessoSuave, contrastText: colors.branco },
    error: { main: colors.erro, light: colors.erroSuave, contrastText: colors.branco },
    warning: { main: colors.mostardaEscura, light: colors.mostardaSuave, contrastText: colors.texto },
    info: { main: colors.petroleo, light: colors.petroleoSuave, contrastText: colors.branco },
    background: {
      default: colors.areia,
      paper: colors.branco,
      subtle: colors.terracotaSuave,
      dark: colors.petroleo,
    },
    text: {
      primary: colors.texto,
      secondary: colors.textoSuave,
      disabled: colors.textoDesabilitado,
    },
    divider: colors.borda,
    status: statusPalette,
  },

  typography,
  spacing: SPACING_UNIT,
  breakpoints: { values: breakpoints },
  shape: { borderRadius: radius.md },

  radius,
  elevation: shadows,
  sizes,
  space,
  fontFamilies,
  fontWeights,

  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: colors.areia,
          color: colors.texto,
          WebkitFontSmoothing: 'antialiased',
          MozOsxFontSmoothing: 'grayscale',
        },
        '#root': { minHeight: '100vh' },
      },
    },

    MuiButton: {
      defaultProps: { disableElevation: true, variant: 'contained' },
      styleOverrides: {
        root: {
          borderRadius: radius.md,
          paddingInline: SPACING_UNIT * 2.5,
          minHeight: sizes.input.md,
        },
        sizeSmall: { minHeight: sizes.input.sm, paddingInline: SPACING_UNIT * 1.75 },
        sizeLarge: { minHeight: sizes.input.lg, paddingInline: SPACING_UNIT * 3 },
        outlined: { borderWidth: 1.5, backgroundColor: colors.branco, '&:hover': { borderWidth: 1.5 } },
      },
    },

    MuiIconButton: {
      styleOverrides: { root: { borderRadius: radius.md } },
    },

    MuiCard: {
      defaultProps: { elevation: 0 },
      styleOverrides: {
        root: {
          borderRadius: radius.xl,
          border: `1px solid ${colors.borda}`,
          backgroundColor: colors.branco,
        },
      },
    },

    MuiPaper: {
      styleOverrides: { rounded: { borderRadius: radius.xl } },
    },

    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: radius.pill,
          fontWeight: fontWeights.semibold,
          fontSize: '0.8125rem',
        },
        filled: { border: '1px solid transparent' },
        outlined: { borderWidth: 1.5 },
        colorPrimary: { '&.MuiChip-filled': { backgroundColor: colors.terracotaSuave, color: colors.terracota } },
        colorSecondary: { '&.MuiChip-filled': { backgroundColor: colors.petroleoSuave, color: colors.petroleo } },
        colorSuccess: { '&.MuiChip-filled': { backgroundColor: colors.sucessoSuave, color: colors.sucesso } },
        colorError: { '&.MuiChip-filled': { backgroundColor: colors.erroSuave, color: colors.erro } },
        colorWarning: { '&.MuiChip-filled': { backgroundColor: colors.mostardaSuave, color: colors.mostardaEscura } },
      },
    },

    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: radius.md,
          backgroundColor: colors.branco,
          '& .MuiOutlinedInput-notchedOutline': { borderColor: colors.borda },
          '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: colors.textoDesabilitado },
          '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: colors.terracota, borderWidth: 1.5 },
        },
        input: { paddingBlock: SPACING_UNIT * 1.375 },
      },
    },

    MuiTextField: {
      defaultProps: { variant: 'outlined', size: 'small', fullWidth: true },
    },

    MuiAppBar: {
      defaultProps: { elevation: 0, color: 'inherit' },
      styleOverrides: {
        root: {
          backgroundColor: colors.branco,
          borderBottom: `1px solid ${colors.borda}`,
        },
      },
    },

    MuiToolbar: {
      styleOverrides: { root: { minHeight: sizes.headerHeight } },
    },

    MuiAvatar: {
      styleOverrides: {
        root: { fontWeight: fontWeights.bold, backgroundColor: colors.petroleo, color: colors.branco },
      },
    },

    MuiRating: {
      defaultProps: { precision: 0.5 },
      styleOverrides: {
        iconFilled: { color: colors.mostarda },
        iconEmpty: { color: colors.borda },
      },
    },

    MuiSwitch: {
      styleOverrides: {
        switchBase: {
          '&.Mui-checked': { color: colors.branco },
          '&.Mui-checked + .MuiSwitch-track': { backgroundColor: colors.terracota, opacity: 1 },
        },
        track: { borderRadius: radius.pill, backgroundColor: colors.textoDesabilitado, opacity: 1 },
      },
    },

    MuiTabs: {
      styleOverrides: {
        indicator: { backgroundColor: colors.terracota, height: 2 },
      },
    },

    MuiTab: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontWeight: fontWeights.medium,
          color: colors.textoSuave,
          minHeight: 40,
          '&.Mui-selected': { color: colors.terracota, fontWeight: fontWeights.semibold },
        },
      },
    },

    MuiListItemButton: {
      styleOverrides: {
        root: {
          borderRadius: radius.md,
          '&.Mui-selected': {
            backgroundColor: colors.terracotaSuave,
            color: colors.terracota,
            fontWeight: fontWeights.semibold,
            '&:hover': { backgroundColor: alpha(colors.terracota, 0.16) },
          },
        },
      },
    },

    MuiBottomNavigationAction: {
      styleOverrides: {
        root: {
          color: colors.textoSuave,
          '&.Mui-selected': { color: colors.terracota },
        },
      },
    },

    MuiDivider: {
      styleOverrides: { root: { borderColor: colors.borda } },
    },

    MuiLink: {
      defaultProps: { underline: 'hover' },
      styleOverrides: { root: { color: colors.terracota, fontWeight: fontWeights.medium } },
    },

    MuiTooltip: {
      styleOverrides: {
        tooltip: { backgroundColor: colors.petroleoEscuro, borderRadius: radius.sm, fontSize: '0.8125rem' },
      },
    },
  },
});

export type AppTheme = typeof theme;
