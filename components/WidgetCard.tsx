import React, { useCallback, useMemo } from "react";
import { StyleSheet, Text, View, Pressable, Platform, Animated } from "react-native";
import { ChevronRight } from "lucide-react-native";
import Colors from "@/constants/colors";
import { Card } from "@/constants/spacing";
import { usePressAnimation } from "@/hooks/useWidgetEffects";

interface WidgetCardProps {
  title: string;
  description: string;
  onPress: () => void;
  children: React.ReactNode;
  isHero?: boolean;
  variant?: "obsidian" | "neon" | "silent" | "titanium" | "aurora";
}

const HERO_BORDER_COLORS: Record<string, string> = {
  obsidian: "rgba(198, 168, 90, 0.25)",
  neon: "rgba(0, 229, 255, 0.25)",
  silent: "rgba(255, 255, 255, 0.1)",
  titanium: "rgba(200, 200, 200, 0.2)",
  aurora: "rgba(179, 136, 255, 0.25)",
};

const HERO_GLOW_COLORS: Record<string, string> = {
  obsidian: "rgba(198, 168, 90, 0.06)",
  neon: "rgba(0, 229, 255, 0.04)",
  silent: "rgba(255, 255, 255, 0.03)",
  titanium: "rgba(200, 200, 200, 0.04)",
  aurora: "rgba(179, 136, 255, 0.06)",
};

export default function WidgetCard({
  title,
  description,
  onPress,
  children,
  isHero = false,
  variant = "obsidian",
}: WidgetCardProps) {
  const { scale, onPressIn, onPressOut } = usePressAnimation();

  const heroBorderColor = useMemo(() => HERO_BORDER_COLORS[variant] ?? HERO_BORDER_COLORS.obsidian, [variant]);

  const heroGlowColor = useMemo(() => HERO_GLOW_COLORS[variant] ?? HERO_GLOW_COLORS.obsidian, [variant]);

  return (
    <Pressable
      onPressIn={onPressIn}
      onPressOut={onPressOut}
      onPress={onPress}
      style={[styles.pressable, isHero && styles.heroPressable]}
    >
      <Animated.View
        style={[
          styles.card,
          isHero && styles.heroCard,
          isHero && { borderColor: heroBorderColor },
          { transform: [{ scale }] },
        ]}
      >
        {isHero && (
          <View style={[styles.heroGlow, { backgroundColor: heroGlowColor }]} />
        )}

        <View style={[styles.inner, isHero && styles.heroInner]}>
          <View style={[styles.previewWrapper, isHero && styles.heroPreviewWrapper]}>
            {children}
          </View>

          <View style={styles.info}>
            <Text style={[styles.title, isHero && styles.heroTitle]}>{title}</Text>
            <Text style={styles.description} numberOfLines={2}>
              {description}
            </Text>
            <View style={styles.arrowRow}>
              <ChevronRight size={14} color={Colors.text.tertiary} />
            </View>
          </View>
        </View>
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pressable: {
    marginBottom: Card.gap,
  },
  heroPressable: {
    marginBottom: 22,
  },
  card: {
    backgroundColor: "#111111",
    borderRadius: Card.borderRadius,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.06)",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 8,
  },
  heroCard: {
    shadowOpacity: 0.5,
    shadowRadius: 24,
    elevation: 12,
  },
  heroGlow: {
    position: "absolute",
    top: -40,
    right: -20,
    width: 160,
    height: 160,
    borderRadius: 80,
  },
  inner: {
    padding: Card.padding.standard,
    flexDirection: "row",
    alignItems: "center",
  },
  heroInner: {
    padding: Card.padding.hero,
  },
  previewWrapper: {
    width: 100,
    height: 100,
    marginRight: 18,
    borderRadius: 20,
    overflow: "hidden",
    backgroundColor: Colors.amoled.background,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.05)",
  },
  heroPreviewWrapper: {
    width: 110,
    height: 110,
    borderRadius: 22,
  },
  info: {
    flex: 1,
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
    color: Colors.text.primary,
    letterSpacing: -0.3,
    marginBottom: 6,
  },
  heroTitle: {
    fontSize: 20,
  },
  description: {
    fontSize: 14,
    color: Colors.text.secondary,
    lineHeight: 20,
    marginBottom: 2,
  },
  arrowRow: {
    marginTop: 4,
  },
});
