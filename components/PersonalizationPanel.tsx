import React, { useCallback, useRef } from "react";
import {
  Modal,
  View,
  Text,
  Pressable,
  StyleSheet,
  Animated,
  Platform,
} from "react-native";
import { X, Palette, Zap, Watch } from "lucide-react-native";
import Colors from "@/constants/colors";
import { useZen, type GlowIntensity, type ClockStyle } from "@/context/ZenContext";
import { getWidgetTheme } from "@/styles/widgetThemes";
import * as Haptics from "expo-haptics";

interface PersonalizationPanelProps {
  visible: boolean;
  onClose: () => void;
}

const COLOR_PRESETS = [
  { name: "Gold", value: "#C6A85A" },
  { name: "White", value: "#FFFFFF" },
  { name: "Cyan", value: "#00E5FF" },
  { name: "Violet", value: "#B388FF" },
  { name: "Rose", value: "#FF80AB" },
];

const GLOW_OPTIONS: { label: string; value: GlowIntensity }[] = [
  { label: "Low", value: "low" },
  { label: "Medium", value: "medium" },
  { label: "High", value: "high" },
];

const STYLE_OPTIONS: { label: string; value: ClockStyle }[] = [
  { label: "Obsidian", value: "obsidian" },
  { label: "Neon", value: "neon" },
  { label: "Silent", value: "silent" },
  { label: "Titanium", value: "titanium" },
  { label: "Aurora", value: "aurora" },
];

export default function PersonalizationPanel({ visible, onClose }: PersonalizationPanelProps) {
  const { settings, updateSettings } = useZen();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(300)).current;

  React.useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 250,
          useNativeDriver: true,
        }),
        Animated.spring(slideAnim, {
          toValue: 0,
          friction: 8,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      fadeAnim.setValue(0);
      slideAnim.setValue(300);
    }
  }, [visible, fadeAnim, slideAnim]);

  const handleClose = useCallback(() => {
    if (Platform.OS !== "web") {
      void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    onClose();
  }, [onClose]);

  const handleSelectColor = useCallback(
    (color: string) => {
      updateSettings({ clockColor: color });
      if (Platform.OS !== "web") {
        void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      }
    },
    [updateSettings]
  );

  const handleSelectGlow = useCallback(
    (glow: GlowIntensity) => {
      updateSettings({ glowIntensity: glow });
      if (Platform.OS !== "web") {
        void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      }
    },
    [updateSettings]
  );

  const handleSelectStyle = useCallback(
    (style: ClockStyle) => {
      updateSettings({ clockStyle: style });
      if (Platform.OS !== "web") {
        void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      }
    },
    [updateSettings]
  );

  const theme = getWidgetTheme(settings.clockStyle, settings.clockColor);
  const glowOpacity = settings.glowIntensity === "low" ? 0.2 : settings.glowIntensity === "medium" ? 0.4 : 0.6;

  return (
    <Modal visible={visible} transparent animationType="none" onRequestClose={handleClose}>
      <Animated.View style={[styles.overlay, { opacity: fadeAnim }]}>
        <Pressable style={styles.backdrop} onPress={handleClose}>
          <View />
        </Pressable>

        <Animated.View
          style={[styles.container, { transform: [{ translateY: slideAnim }] }]}
        >
          <View style={styles.header}>
            <Text style={styles.title}>Personalize</Text>
            <Pressable style={styles.closeBtn} onPress={handleClose}>
              <X size={20} color={Colors.text.secondary} />
            </Pressable>
          </View>

          <View style={styles.previewArea}>
            <View
              style={[
                styles.previewGlow,
                {
                  backgroundColor: theme.timeColor,
                  opacity: glowOpacity * 0.25,
                },
              ]}
            />
            <Text
              style={[
                styles.previewTime,
                {
                  color: theme.timeColor,
                  fontWeight: theme.timeWeight === "300" ? "300" : theme.timeWeight === "400" ? "400" : "600",
                  ...(theme.textShadowColor ? {
                    textShadowColor: theme.textShadowColor,
                    textShadowOffset: { width: 0, height: 0 },
                    textShadowRadius: theme.textShadowRadius ?? 0,
                  } : {}),
                },
              ]}
            >
              10:28
            </Text>
            <Text style={styles.previewLabel}>
              {settings.clockStyle === "obsidian"
                ? "Obsidian Elite"
                : settings.clockStyle === "neon"
                  ? "Neon Pulse"
                  : settings.clockStyle === "silent"
                    ? "Silent Minimal"
                    : settings.clockStyle === "titanium"
                      ? "Titanium Core"
                      : "Aurora Void"}
            </Text>
          </View>

          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Palette size={14} color={Colors.accent.gold} />
              <Text style={styles.sectionTitle}>Clock Color</Text>
            </View>
            <View style={styles.colorRow}>
              {COLOR_PRESETS.map((c) => (
                <Pressable
                  key={c.value}
                  style={[
                    styles.colorCircle,
                    { backgroundColor: c.value },
                    settings.clockColor === c.value && styles.colorCircleActive,
                  ]}
                  onPress={() => handleSelectColor(c.value)}
                >
                  {settings.clockColor === c.value && (
                    <View style={styles.colorCheck}>
                      <Text style={styles.colorCheckText}>✓</Text>
                    </View>
                  )}
                </Pressable>
              ))}
            </View>
          </View>

          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Zap size={14} color={Colors.accent.gold} />
              <Text style={styles.sectionTitle}>Glow Intensity</Text>
            </View>
            <View style={styles.segmentRow}>
              {GLOW_OPTIONS.map((g) => (
                <Pressable
                  key={g.value}
                  style={[
                    styles.segmentBtn,
                    settings.glowIntensity === g.value && styles.segmentBtnActive,
                  ]}
                  onPress={() => handleSelectGlow(g.value)}
                >
                  <Text
                    style={[
                      styles.segmentText,
                      settings.glowIntensity === g.value && styles.segmentTextActive,
                    ]}
                  >
                    {g.label}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>

          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Watch size={14} color={Colors.accent.gold} />
              <Text style={styles.sectionTitle}>Clock Style</Text>
            </View>
            <View style={styles.styleGrid}>
              {STYLE_OPTIONS.map((s) => (
                <Pressable
                  key={s.value}
                  style={[
                    styles.styleBtn,
                    settings.clockStyle === s.value && styles.styleBtnActive,
                  ]}
                  onPress={() => handleSelectStyle(s.value)}
                >
                  <Text
                    style={[
                      styles.styleText,
                      settings.clockStyle === s.value && styles.styleTextActive,
                    ]}
                  >
                    {s.label}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>
        </Animated.View>
      </Animated.View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.7)",
    justifyContent: "flex-end",
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 1,
  },
  container: {
    backgroundColor: "#0A0A0A",
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    padding: 24,
    paddingBottom: 40,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.06)",
    zIndex: 2,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: "800",
    color: Colors.text.primary,
    letterSpacing: -0.3,
  },
  closeBtn: {
    padding: 4,
  },
  previewArea: {
    backgroundColor: Colors.amoled.background,
    borderRadius: 24,
    paddingVertical: 32,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 24,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.05)",
    overflow: "hidden",
    position: "relative",
  },
  previewGlow: {
    position: "absolute",
    width: 120,
    height: 120,
    borderRadius: 60,
  },
  previewTime: {
    fontSize: 42,
    fontWeight: "300",
    letterSpacing: -1,
    zIndex: 2,
  },
  previewLabel: {
    fontSize: 12,
    color: Colors.text.tertiary,
    marginTop: 8,
    textTransform: "uppercase",
    letterSpacing: 1,
    zIndex: 2,
  },
  section: {
    marginBottom: 20,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.text.primary,
  },
  colorRow: {
    flexDirection: "row",
    gap: 12,
  },
  colorCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "transparent",
  },
  colorCircleActive: {
    borderColor: Colors.text.primary,
  },
  colorCheck: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  colorCheckText: {
    fontSize: 10,
    color: "#FFFFFF",
    fontWeight: "700",
  },
  styleGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  styleBtn: {
    backgroundColor: "#111111",
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.05)",
  },
  styleBtnActive: {
    borderColor: Colors.accent.gold,
    backgroundColor: "rgba(198, 168, 90, 0.1)",
  },
  styleText: {
    fontSize: 13,
    fontWeight: "500",
    color: Colors.text.secondary,
  },
  styleTextActive: {
    color: Colors.accent.gold,
    fontWeight: "700",
  },
  segmentRow: {
    flexDirection: "row",
    gap: 8,
  },
  segmentBtn: {
    flex: 1,
    backgroundColor: "#111111",
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.05)",
  },
  segmentBtnActive: {
    borderColor: Colors.accent.gold,
    backgroundColor: "rgba(198, 168, 90, 0.1)",
  },
  segmentText: {
    fontSize: 14,
    fontWeight: "500",
    color: Colors.text.secondary,
  },
  segmentTextActive: {
    color: Colors.accent.gold,
    fontWeight: "700",
  },
});
