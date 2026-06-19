import { StyleSheet } from "react-native";
import Colors from "@/constants/colors";

export interface WidgetTheme {
  name: string;
  timeColor: string;
  glowColor: string;
  timeWeight: "300" | "400" | "600" | "700";
  showGlow: boolean;
  showLabel: boolean;
  labelText?: string;
  textShadowColor?: string;
  textShadowRadius?: number;
  description: string;
}

export const WidgetThemes: Record<string, WidgetTheme> = {
  obsidian: {
    name: "Obsidian Elite",
    timeColor: Colors.accent.gold,
    glowColor: "rgba(198, 168, 90, 0.15)",
    timeWeight: "300",
    showGlow: true,
    showLabel: false,
    description: "Minimal time with breathing glow",
  },
  neon: {
    name: "Neon Pulse",
    timeColor: "#00E5FF",
    glowColor: "rgba(0, 229, 255, 0.2)",
    timeWeight: "400",
    showGlow: true,
    showLabel: true,
    labelText: "NEON PULSE",
    textShadowColor: "#00E5FF",
    textShadowRadius: 12,
    description: "Futuristic glow with subtle pulse",
  },
  silent: {
    name: "Silent Minimal",
    timeColor: "#FFFFFF",
    glowColor: "transparent",
    timeWeight: "300",
    showGlow: false,
    showLabel: false,
    description: "Monochrome, ultra clean, focus-oriented",
  },
  titanium: {
    name: "Titanium Core",
    timeColor: "#E8E8E8",
    glowColor: "rgba(200, 200, 200, 0.08)",
    timeWeight: "600",
    showGlow: true,
    showLabel: false,
    description: "Metallic flagship with silver accents",
  },
  aurora: {
    name: "Aurora Void",
    timeColor: "#B388FF",
    glowColor: "rgba(179, 136, 255, 0.18)",
    timeWeight: "400",
    showGlow: true,
    showLabel: true,
    labelText: "AURORA",
    textShadowColor: "#7C4DFF",
    textShadowRadius: 18,
    description: "Cinematic AMOLED atmosphere",
  },
} as const;

export function getWidgetTheme(clockStyle: string, clockColor?: string): WidgetTheme {
  const base = WidgetThemes[clockStyle] ?? WidgetThemes.obsidian;
  if (clockColor && clockStyle === "obsidian") {
    return { ...base, timeColor: clockColor, glowColor: base.glowColor.replace("198, 168, 90", hexToRgb(clockColor)) };
  }
  return base;
}

function hexToRgb(hex: string): string {
  const clean = hex.replace("#", "");
  const r = parseInt(clean.substring(0, 2), 16);
  const g = parseInt(clean.substring(2, 4), 16);
  const b = parseInt(clean.substring(4, 6), 16);
  return `${r}, ${g}, ${b}`;
}

export const widgetPreviewBase = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center" as const,
    alignItems: "center" as const,
    backgroundColor: Colors.amoled.background,
  },
  glow: {
    position: "absolute" as const,
    borderRadius: 9999,
  },
  time: {
    fontSize: 22,
    letterSpacing: -0.5,
    zIndex: 2,
  },
  label: {
    fontSize: 8,
    color: Colors.text.tertiary,
    marginTop: 6,
    textTransform: "uppercase" as const,
    letterSpacing: 0.8,
    zIndex: 2,
  },
  date: {
    fontSize: 9,
    color: Colors.text.tertiary,
    marginTop: 4,
    textTransform: "uppercase" as const,
    letterSpacing: 0.5,
    zIndex: 2,
  },
});
