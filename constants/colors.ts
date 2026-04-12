export const palette = {
  // Neutrals
  black: '#0A0A0B',
  dark100: '#111113',
  dark200: '#18181C',
  dark300: '#222228',
  dark400: '#2C2C35',
  dark500: '#3A3A46',
  gray400: '#6B6B7E',
  gray300: '#9494A8',
  gray200: '#C2C2D4',
  gray100: '#E8E8F0',
  white: '#F4F4FA',

  // Accents
  accent: '#6C8EF5',      
  accentLight: '#A5B8FF',
  accentDark: '#4A6AE0',
  green: '#4CAF82',
  greenLight: '#7DD4A8',
  red: '#E05C5C',
  amber: '#E0A24A',
};

export type Theme = typeof darkTheme;

export const darkTheme = {
  dark: true,
  colors: {
    background: palette.dark100,
    surface: palette.dark300,
    surfaceElevated: palette.dark400,
    border: palette.dark500,
    textPrimary: palette.white,
    textSecondary: palette.gray300,
    textMuted: palette.gray400,
    accent: palette.accent,
    accentLight: palette.accentLight,
    green: palette.green,
    greenLight: palette.greenLight,
    red: palette.red,
    cardBg: palette.dark300,
    inputBg: palette.dark200,
    placeholder: palette.gray400,
    statusBar: 'light' as const,
  },
};

export const lightTheme: Theme = {
  dark: false,
  colors: {
    background: '#F0F0F8',
    surface: '#FFFFFF',
    surfaceElevated: '#E8E8F4',
    border: '#D4D4E4',
    textPrimary: '#111113',
    textSecondary: '#44445A',
    textMuted: '#8888A4',
    accent: palette.accentDark,
    accentLight: palette.accent,
    green: '#2E8A5C',
    greenLight: '#4CAF82',
    red: palette.red,
    cardBg: '#FFFFFF',
    inputBg: '#E8E8F4',
    placeholder: '#9494A8',
    statusBar: 'light',
  },
};