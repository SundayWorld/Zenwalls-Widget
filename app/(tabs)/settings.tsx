import React, { useCallback, useRef, useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  Pressable,
  Alert,
  ScrollView,
  Animated,
  Platform,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Crown, RotateCcw, Shield, Check, SlidersHorizontal, ChevronRight } from "lucide-react-native";
import { StatusBar } from "expo-status-bar";
import Colors from "@/constants/colors";
import { Card } from "@/constants/spacing";
import { usePremium } from "@/premium/usePremium";
import { useZen } from "@/context/ZenContext";
import { usePressAnimation } from "@/hooks/useWidgetEffects";
import PersonalizationPanel from "@/components/PersonalizationPanel";

export default function SettingsScreen() {
  const insets = useSafeAreaInsets();
  const { isPremium, isCheckingPremium, restorePurchases, isRestoring } = usePremium();
  const { scale, onPressIn, onPressOut } = usePressAnimation();
  const [panelVisible, setPanelVisible] = useState(false);

  const handleRestore = useCallback(async () => {
    try {
      const result = await restorePurchases();
      if (result.success) {
        Alert.alert("Success", "Your purchases have been restored.");
      } else {
        Alert.alert("No Purchases Found", "We couldn't find any previous purchases to restore.");
      }
    } catch {
      Alert.alert("Error", "Failed to restore purchases. Please try again.");
    }
  }, [restorePurchases]);

  const handleOpenPersonalize = useCallback(() => {
    setPanelVisible(true);
  }, []);

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <StatusBar style="light" />
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.title}>Settings</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Subscription</Text>

          <View style={styles.planCard}>
            <View style={styles.planGlow} />
            <View style={styles.planContent}>
              <View style={styles.planLeft}>
                <View
                  style={[
                    styles.planIcon,
                    isPremium ? styles.planIconPremium : styles.planIconFree,
                  ]}
                >
                  {isPremium ? (
                    <Crown size={22} color={Colors.accent.gold} />
                  ) : (
                    <Shield size={22} color={Colors.text.secondary} />
                  )}
                </View>
                <View style={styles.planInfo}>
                  <Text style={styles.planLabel}>Current Plan</Text>
                  <Text style={styles.planName}>
                    {isCheckingPremium ? "Loading..." : isPremium ? "Premium" : "Free"}
                  </Text>
                </View>
              </View>

              {isPremium && (
                <View style={styles.activeBadge}>
                  <Check size={11} color={Colors.amoled.background} />
                  <Text style={styles.activeBadgeText}>Active</Text>
                </View>
              )}
            </View>
          </View>

          <Animated.View style={{ transform: [{ scale }] }}>
            <Pressable
              onPressIn={onPressIn}
              onPressOut={onPressOut}
              style={({ pressed }) => [styles.rowButton, pressed && styles.rowPressed]}
              onPress={handleRestore}
              disabled={isRestoring}
            >
              <View style={styles.rowLeft}>
                <RotateCcw size={18} color={Colors.text.secondary} />
                <Text style={styles.rowText}>
                  {isRestoring ? "Restoring..." : "Restore Purchases"}
                </Text>
              </View>
              <ChevronRight size={14} color={Colors.text.tertiary} />
            </Pressable>
          </Animated.View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Customization</Text>

          <Pressable
            style={({ pressed }) => [styles.rowButton, pressed && styles.rowPressed]}
            onPress={handleOpenPersonalize}
          >
            <View style={styles.rowLeft}>
              <SlidersHorizontal size={18} color={Colors.text.secondary} />
              <Text style={styles.rowText}>Personalize Widgets</Text>
            </View>
            <ChevronRight size={14} color={Colors.text.tertiary} />
          </Pressable>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionLabel}>About</Text>

          <View style={styles.aboutCard}>
            <Text style={styles.aboutTitle}>ZenWalls Elite</Text>
            <Text style={styles.aboutVersion}>Version 1.0.0</Text>
            <Text style={styles.aboutDesc}>
              Premium AMOLED widgets designed for focus, calm, and style.
            </Text>
          </View>
        </View>
      </ScrollView>

      <PersonalizationPanel visible={panelVisible} onClose={() => setPanelVisible(false)} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.amoled.background,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 24,
    paddingBottom: 48,
  },
  header: {
    marginBottom: 36,
    alignItems: "center",
  },
  title: {
    fontSize: 32,
    fontWeight: "800",
    color: Colors.text.primary,
    letterSpacing: -0.5,
  },
  section: {
    marginBottom: 34,
  },
  sectionLabel: {
    fontSize: 12,
    fontWeight: "600",
    color: Colors.text.tertiary,
    textTransform: "uppercase",
    letterSpacing: 0.8,
    marginBottom: 14,
    paddingLeft: 4,
  },
  planCard: {
    backgroundColor: "#111111",
    borderRadius: Card.borderRadius,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.05)",
    overflow: "hidden",
    position: "relative",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 6,
  },
  planGlow: {
    position: "absolute",
    top: -50,
    right: -50,
    width: 150,
    height: 150,
    backgroundColor: "rgba(198, 168, 90, 0.06)",
    borderRadius: 75,
  },
  planContent: {
    padding: Card.padding.standard,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  planLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  planIcon: {
    width: 52,
    height: 52,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  planIconPremium: {
    backgroundColor: "rgba(198, 168, 90, 0.12)",
  },
  planIconFree: {
    backgroundColor: "rgba(255,255,255,0.05)",
  },
  planInfo: {
    marginLeft: 16,
  },
  planLabel: {
    fontSize: 13,
    color: Colors.text.tertiary,
    marginBottom: 4,
  },
  planName: {
    fontSize: 22,
    fontWeight: "700",
    color: Colors.text.primary,
    letterSpacing: -0.3,
  },
  activeBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: Colors.accent.gold,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
  },
  activeBadgeText: {
    fontSize: 11,
    fontWeight: "700",
    color: Colors.amoled.background,
  },
  rowButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#111111",
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.04)",
    marginBottom: 10,
  },
  rowPressed: {
    opacity: 0.8,
  },
  rowLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  rowText: {
    fontSize: 16,
    fontWeight: "500",
    color: Colors.text.primary,
  },
  aboutCard: {
    backgroundColor: "#111111",
    borderRadius: Card.borderRadius,
    padding: Card.padding.standard,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.04)",
    alignItems: "center",
  },
  aboutTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: Colors.text.primary,
    marginBottom: 4,
  },
  aboutVersion: {
    fontSize: 13,
    color: Colors.text.tertiary,
    marginBottom: 10,
  },
  aboutDesc: {
    fontSize: 14,
    color: Colors.text.secondary,
    textAlign: "center",
    lineHeight: 20,
  },
});
