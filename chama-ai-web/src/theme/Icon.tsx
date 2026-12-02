import { useTheme } from '@mui/material/styles';
import type { LucideProps } from 'lucide-react';
import { ICON_STROKE_WIDTH, icons, type IconName } from './icons';
import { sizes } from './spacing';

type IconSize = keyof typeof sizes.icon;
type IconColor =
  | 'inherit'
  | 'primary'
  | 'secondary'
  | 'accent'
  | 'success'
  | 'error'
  | 'textPrimary'
  | 'textSecondary';

export interface IconProps extends Omit<LucideProps, 'size' | 'color' | 'ref'> {
  name: IconName;
  size?: IconSize;
  color?: IconColor;
}

export function Icon({ name, size = 'md', color = 'inherit', ...rest }: IconProps) {
  const theme = useTheme();
  const Component = icons[name];

  const colorMap: Record<IconColor, string> = {
    inherit: 'currentColor',
    primary: theme.palette.primary.main,
    secondary: theme.palette.secondary.main,
    accent: theme.palette.accent.main,
    success: theme.palette.success.main,
    error: theme.palette.error.main,
    textPrimary: theme.palette.text.primary,
    textSecondary: theme.palette.text.secondary,
  };

  return (
    <Component
      size={sizes.icon[size]}
      color={colorMap[color]}
      strokeWidth={ICON_STROKE_WIDTH}
      aria-hidden={rest['aria-label'] ? undefined : true}
      {...rest}
    />
  );
}
