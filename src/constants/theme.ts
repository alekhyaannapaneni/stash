/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://unistyl.es/), etc.
 */

import '@/global.css';

import { Platform } from 'react-native';
import { BrandColors } from './colors';

export const Colors = {
  light: {
    text: BrandColors.forest,
    background: BrandColors.cream,
    backgroundElement: BrandColors.pistachio,
    backgroundSelected: BrandColors.sage,
    textSecondary: BrandColors.fern,
  },
  dark: {
    text: BrandColors.cream,
    background: '#182B22',
    backgroundElement: BrandColors.forest,
    backgroundSelected: '#3C604A',
    textSecondary: BrandColors.sage,
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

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
    sans: 'var(--font-display)',
    serif: 'var(--font-serif)',
    rounded: 'var(--font-rounded)',
    mono: 'var(--font-mono)',
  },
});

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;


export const StashTheme = {
    colors: {
        background: '#F8F7EF',
        primary: '#294C3B',
        secondary: '#52775C',
        sage: '#91AF88',
        muted: '#68836A',
        surface: '#E2EBD9',
        gold: '#DAB76A',

        text: '#294C3B',
        textSecondary: '#68836A',
        separator: '#DCE2D5',
        inactive: '#9CA69A',
        modal: '#FFFFFF',
        destructive: '#B84A4A',
    },

    spacing: {
        xs: 4,
        sm: 8,
        md: 12,
        lg: 16,
        xl: 24,
        xxl: 32,
        xxxl: 48,
    },

    typography: {
        largeTitle: 34,
        balance: 44,
        sectionTitle: 22,
        body: 17,
        secondary: 15,
        caption: 13,
        tabLabel: 11,
    },

    radius: {
        small: 8,
        medium: 12,
        large: 20,
        full: 999,
    },

    icons: {
        small: 16,
        medium: 22,
        navigation: 26,
        large: 32,
    },

    layout: {
        screenPadding: 24,
        spendingBarHeight: 8,
        rowMinHeight: 56,
        maxContentWidth: 600,
    },
} as const;
