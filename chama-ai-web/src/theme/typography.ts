import '@fontsource/rubik/400.css';
import '@fontsource/rubik/500.css';
import '@fontsource/rubik/600.css';
import '@fontsource/rubik/700.css';
import '@fontsource/caveat/700.css';
import type { TypographyVariantsOptions } from '@mui/material/styles';

export const fontFamilies = {
  base: '"Rubik", system-ui, "Segoe UI", Roboto, sans-serif',
  handwritten: '"Caveat", "Rubik", cursive',
} as const;

export const fontWeights = {
  regular: 400,
  medium: 500,
  semibold: 600,
  bold: 700,
} as const;

export const typography: TypographyVariantsOptions = {
  fontFamily: fontFamilies.base,
  fontWeightRegular: fontWeights.regular,
  fontWeightMedium: fontWeights.medium,
  fontWeightBold: fontWeights.bold,
  htmlFontSize: 16,
  fontSize: 16,

  h1: { fontSize: '2rem', lineHeight: '2.5rem', fontWeight: fontWeights.bold },
  h2: { fontSize: '1.5rem', lineHeight: '2rem', fontWeight: fontWeights.semibold },
  h3: { fontSize: '1.25rem', lineHeight: '1.75rem', fontWeight: fontWeights.semibold },
  h4: { fontSize: '1.125rem', lineHeight: '1.625rem', fontWeight: fontWeights.semibold },
  h5: { fontSize: '1rem', lineHeight: '1.5rem', fontWeight: fontWeights.semibold },
  h6: { fontSize: '0.875rem', lineHeight: '1.25rem', fontWeight: fontWeights.semibold },

  subtitle1: { fontSize: '1rem', lineHeight: '1.5rem', fontWeight: fontWeights.medium },
  subtitle2: { fontSize: '0.875rem', lineHeight: '1.25rem', fontWeight: fontWeights.medium },

  body1: { fontSize: '1rem', lineHeight: '1.5rem', fontWeight: fontWeights.regular },
  body2: { fontSize: '0.875rem', lineHeight: '1.25rem', fontWeight: fontWeights.regular },

  caption: { fontSize: '0.8125rem', lineHeight: '1.125rem', fontWeight: fontWeights.medium },
  overline: {
    fontSize: '0.75rem',
    lineHeight: '1rem',
    fontWeight: fontWeights.semibold,
    letterSpacing: '0.06em',
  },

  button: {
    fontSize: '0.9375rem',
    lineHeight: '1.5rem',
    fontWeight: fontWeights.semibold,
    textTransform: 'none',
  },

  handwritten: {
    fontFamily: fontFamilies.handwritten,
    fontSize: '1.75rem',
    lineHeight: '2rem',
    fontWeight: fontWeights.bold,
  },
};
