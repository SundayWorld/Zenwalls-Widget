export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
  huge: 40,
  massive: 56,
} as const;

export const Radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  round: 9999,
} as const;

export const Card = {
  padding: {
    compact: 16,
    standard: 22,
    hero: 24,
  },
  borderRadius: 24,
  gap: 18,
} as const;

export default Spacing;
