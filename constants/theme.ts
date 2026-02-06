/**
 * Streaky Theme Configuration
 */

import { Platform } from 'react-native';

export const Colors = {
  light: {
    text: '#1A1C1E',
    textSecondary: '#6C727A',
    background: '#F8F9FA',
    surface: '#FFFFFF',
    border: '#E9ECEF',
    primary: '#6366F1', // Indigo
    secondary: '#10B981', // Emerald
    accent: '#F59E0B', // Amber
    error: '#EF4444',
    success: '#10B981',
    tint: '#6366F1',
    icon: '#687076',
    tabIconDefault: '#9BA1A6',
    tabIconSelected: '#6366F1',
    card: '#FFFFFF',
    streak: '#FF4D4D',
  },
  dark: {
    text: '#F8F9FA',
    textSecondary: '#9BA1A6',
    background: '#0F172A', // Slate 900
    surface: '#1E293B', // Slate 800
    border: '#334155',
    primary: '#818CF8',
    secondary: '#34D399',
    accent: '#FBBF24',
    error: '#F87171',
    success: '#34D399',
    tint: '#818CF8',
    icon: '#9BA1A6',
    tabIconDefault: '#64748B',
    tabIconSelected: '#818CF8',
    card: '#1E293B',
    streak: '#FF6B6B',
  },
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const BorderRadius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
  pill: 9999,
};

export const Shadows = {
  light: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  medium: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 4,
  },
  large: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 8,
  },
};

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});
