const fontFamily = undefined as string | undefined;

export const Typography = {
  family: fontFamily,

  size: {
    hero: 42,
    h1: 34,
    h2: 28,
    h3: 22,
    body: 16,
    caption: 14,
    small: 12,
    tiny: 10,
  } as const,

  weight: {
    thin: "300" as const,
    regular: "400" as const,
    medium: "500" as const,
    semibold: "600" as const,
    bold: "700" as const,
    heavy: "800" as const,
  },

  lineHeight: {
    tight: 1.1,
    normal: 1.4,
    relaxed: 1.6,
  },

  letterSpacing: {
    tight: -1,
    normal: -0.3,
    wide: 0.3,
    wider: 0.8,
    widest: 1.5,
  },
} as const;

export default Typography;
