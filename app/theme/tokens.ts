/**
 * Design tokens mapped from replica/design/tokens.json.
 * Components consume these via NativeWind/Tailwind theme — never raw hex.
 */

export const colors = {
  bg: '#000000',
  surface: '#141414',
  border: '#2a2a2a',
  'border-input': '#8e8e8e',
  text: '#ffffff',
  'text-muted': '#a8a8a8',
  accent: '#1d4ed8',
  'on-accent': '#ffffff',
  danger: '#ef4444',
  success: '#22c55e',
} as const;

export const fontSize = {
  xs: 12,
  sm: 14,
  base: 16,
  lg: 20,
  xl: 28,
  display: 40,
} as const;

export const lineHeight = {
  xs: 16,
  sm: 20,
  base: 24,
  lg: 28,
  xl: 34,
  display: 44,
} as const;

export const fontWeight = {
  xs: '500',
  sm: '400',
  base: '400',
  lg: '600',
  xl: '700',
  display: '700',
} as const;

export const space = {
  0: 0,
  1: 4,
  2: 8,
  3: 12,
  4: 16,
  5: 24,
  6: 32,
  7: 48,
  8: 64,
} as const;

export const borderRadius = {
  sm: 6,
  md: 10,
  lg: 16,
  pill: 999,
} as const;

export const shadow = {
  card: { shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.4, shadowRadius: 2, elevation: 2 },
  pop: { shadowColor: '#000', shadowOffset: { width: 0, height: 12 }, shadowOpacity: 0.5, shadowRadius: 32, elevation: 8 },
} as const;

export const motion = {
  fast: 120,
  base: 200,
} as const;

export type ColorKey = keyof typeof colors;
