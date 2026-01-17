import { MD3LightTheme, MD3DarkTheme, configureFonts } from 'react-native-paper';
import type { MD3Theme } from 'react-native-paper';

const fontConfig = {
  displayLarge: {
    fontFamily: 'System',
    fontSize: 57,
    fontWeight: '400' as const,
    letterSpacing: 0,
    lineHeight: 64,
  },
  displayMedium: {
    fontFamily: 'System',
    fontSize: 45,
    fontWeight: '400' as const,
    letterSpacing: 0,
    lineHeight: 52,
  },
  displaySmall: {
    fontFamily: 'System',
    fontSize: 36,
    fontWeight: '400' as const,
    letterSpacing: 0,
    lineHeight: 44,
  },
  headlineLarge: {
    fontFamily: 'System',
    fontSize: 32,
    fontWeight: '400' as const,
    letterSpacing: 0,
    lineHeight: 40,
  },
  headlineMedium: {
    fontFamily: 'System',
    fontSize: 28,
    fontWeight: '400' as const,
    letterSpacing: 0,
    lineHeight: 36,
  },
  headlineSmall: {
    fontFamily: 'System',
    fontSize: 24,
    fontWeight: '400' as const,
    letterSpacing: 0,
    lineHeight: 32,
  },
  titleLarge: {
    fontFamily: 'System',
    fontSize: 22,
    fontWeight: '500' as const,
    letterSpacing: 0,
    lineHeight: 28,
  },
  titleMedium: {
    fontFamily: 'System',
    fontSize: 16,
    fontWeight: '500' as const,
    letterSpacing: 0.15,
    lineHeight: 24,
  },
  titleSmall: {
    fontFamily: 'System',
    fontSize: 14,
    fontWeight: '500' as const,
    letterSpacing: 0.1,
    lineHeight: 20,
  },
  bodyLarge: {
    fontFamily: 'System',
    fontSize: 16,
    fontWeight: '400' as const,
    letterSpacing: 0.15,
    lineHeight: 24,
  },
  bodyMedium: {
    fontFamily: 'System',
    fontSize: 14,
    fontWeight: '400' as const,
    letterSpacing: 0.25,
    lineHeight: 20,
  },
  bodySmall: {
    fontFamily: 'System',
    fontSize: 12,
    fontWeight: '400' as const,
    letterSpacing: 0.4,
    lineHeight: 16,
  },
  labelLarge: {
    fontFamily: 'System',
    fontSize: 14,
    fontWeight: '500' as const,
    letterSpacing: 0.1,
    lineHeight: 20,
  },
  labelMedium: {
    fontFamily: 'System',
    fontSize: 12,
    fontWeight: '500' as const,
    letterSpacing: 0.5,
    lineHeight: 16,
  },
  labelSmall: {
    fontFamily: 'System',
    fontSize: 11,
    fontWeight: '500' as const,
    letterSpacing: 0.5,
    lineHeight: 16,
  },
};

// Custom light theme
export const lightTheme: MD3Theme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: '#2E7D32', // Green - growth, hope
    onPrimary: '#FFFFFF',
    primaryContainer: '#A5D6A7',
    onPrimaryContainer: '#1B5E20',
    secondary: '#5C6BC0', // Indigo - calm, depth
    onSecondary: '#FFFFFF',
    secondaryContainer: '#C5CAE9',
    onSecondaryContainer: '#303F9F',
    tertiary: '#FF8A65', // Coral - warmth
    onTertiary: '#FFFFFF',
    tertiaryContainer: '#FFCCBC',
    onTertiaryContainer: '#BF360C',
    error: '#D32F2F',
    onError: '#FFFFFF',
    errorContainer: '#FFCDD2',
    onErrorContainer: '#B71C1C',
    background: '#FAFAFA',
    onBackground: '#212121',
    surface: '#FFFFFF',
    onSurface: '#212121',
    surfaceVariant: '#F5F5F5',
    onSurfaceVariant: '#616161',
    outline: '#BDBDBD',
    outlineVariant: '#E0E0E0',
    inverseSurface: '#303030',
    inverseOnSurface: '#FAFAFA',
    inversePrimary: '#81C784',
    elevation: {
      level0: 'transparent',
      level1: '#F5F5F5',
      level2: '#EEEEEE',
      level3: '#E0E0E0',
      level4: '#BDBDBD',
      level5: '#9E9E9E',
    },
    surfaceDisabled: 'rgba(33, 33, 33, 0.12)',
    onSurfaceDisabled: 'rgba(33, 33, 33, 0.38)',
    backdrop: 'rgba(0, 0, 0, 0.5)',
    shadow: '#000000',
    scrim: '#000000',
  },
  fonts: configureFonts({ config: fontConfig }),
};

// Custom dark theme
export const darkTheme: MD3Theme = {
  ...MD3DarkTheme,
  colors: {
    ...MD3DarkTheme.colors,
    primary: '#81C784', // Light green
    onPrimary: '#1B5E20',
    primaryContainer: '#2E7D32',
    onPrimaryContainer: '#A5D6A7',
    secondary: '#9FA8DA', // Light indigo
    onSecondary: '#303F9F',
    secondaryContainer: '#5C6BC0',
    onSecondaryContainer: '#C5CAE9',
    tertiary: '#FFAB91', // Light coral
    onTertiary: '#BF360C',
    tertiaryContainer: '#FF8A65',
    onTertiaryContainer: '#FFCCBC',
    error: '#EF9A9A',
    onError: '#B71C1C',
    errorContainer: '#D32F2F',
    onErrorContainer: '#FFCDD2',
    background: '#121212',
    onBackground: '#E0E0E0',
    surface: '#1E1E1E',
    onSurface: '#E0E0E0',
    surfaceVariant: '#2C2C2C',
    onSurfaceVariant: '#BDBDBD',
    outline: '#757575',
    outlineVariant: '#424242',
    inverseSurface: '#E0E0E0',
    inverseOnSurface: '#303030',
    inversePrimary: '#2E7D32',
    elevation: {
      level0: 'transparent',
      level1: '#1E1E1E',
      level2: '#232323',
      level3: '#282828',
      level4: '#2C2C2C',
      level5: '#303030',
    },
    surfaceDisabled: 'rgba(224, 224, 224, 0.12)',
    onSurfaceDisabled: 'rgba(224, 224, 224, 0.38)',
    backdrop: 'rgba(0, 0, 0, 0.7)',
    shadow: '#000000',
    scrim: '#000000',
  },
  fonts: configureFonts({ config: fontConfig }),
};

// Color zone colors for emotions
export const colorZoneColors = {
  red: {
    light: { background: '#FFEBEE', text: '#C62828', border: '#EF5350' },
    dark: { background: '#4A1515', text: '#EF9A9A', border: '#EF5350' },
  },
  blue: {
    light: { background: '#E3F2FD', text: '#1565C0', border: '#42A5F5' },
    dark: { background: '#0D2840', text: '#90CAF9', border: '#42A5F5' },
  },
  yellow: {
    light: { background: '#FFF8E1', text: '#F57F17', border: '#FFCA28' },
    dark: { background: '#3D3000', text: '#FFE082', border: '#FFCA28' },
  },
  green: {
    light: { background: '#E8F5E9', text: '#2E7D32', border: '#66BB6A' },
    dark: { background: '#1B3D1F', text: '#A5D6A7', border: '#66BB6A' },
  },
};

