import React, { useEffect, useState, useCallback } from "react";
import { StyleSheet, Text, View, ScrollView, Alert, Platform } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Sparkles } from "lucide-react-native";
import { StatusBar } from "expo-status-bar";
import Colors from "@/constants/colors";
import { useZen } from "@/context/ZenContext";
import { getItem, setItem } from "@/utils/storage";
import HeroSection from "@/components/HeroSection";
import WidgetCard from "@/components/WidgetCard";
import {
  ObsidianClockPreview,
  NeonPulsePreview,
  SilentMinimalPreview,
  TitaniumCorePreview,
  AuroraVoidPreview,
  WeatherPreview,
  QuotePreview,
} from "@/components/WidgetPreview";
import PaywallModal from "@/components/PaywallModal";

const FIRST_TIME_KEY = "@zenwalls:firstTimeSeen";

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const { isPremium, isCheckingPremium } = useZen();
  const [showFirstTime, setShowFirstTime] = useState(false);
  const [paywallVisible, setPaywallVisible] = useState(false);
  const [selectedWidget, setSelectedWidget] = useState("");

  useEffect(() => {
    const checkFirstTime = async () => {
      const hasSeen = await getItem(FIRST_TIME_KEY, false);
      if (!hasSeen) {
        setShowFirstTime(true);
      }
    };
    void checkFirstTime();
  }, []);

  const dismissFirstTime = useCallback(() => {
    setShowFirstTime(false);
    void setItem(FIRST_TIME_KEY, true);
  }, []);

  const handleWidgetPress = useCallback(
    (widgetName: string) => {
      if (isPremium) {
        Alert.alert(
          `${widgetName} Widget`,
          "To add this widget:\n\n1. Long press on your home screen\n2. Tap 'Widgets'\n3. Find ZenWalls Elite\n4. Drag the widget to your home screen",
          [{ text: "Got it" }],
        );
      } else {
        setSelectedWidget(widgetName);
        setPaywallVisible(true);
      }
    },
    [isPremium],
  );

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <StatusBar style="light" />
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <HeroSection />

        {showFirstTime && (
          <View style={styles.firstTimeBanner}>
            <Sparkles size={16} color={Colors.accent.gold} />
            <Text style={styles.firstTimeText}>Tap any widget to place it on your home screen</Text>
            <Text style={styles.firstTimeDismiss} onPress={dismissFirstTime}>
              Got it
            </Text>
          </View>
        )}

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Clock Widgets</Text>
            <Text style={styles.sectionCount}>5 styles</Text>
          </View>

          <WidgetCard
            title="Obsidian Elite"
            description="Ultra minimal with breathing glow"
            onPress={() => handleWidgetPress("Obsidian Clock")}
            isHero
            variant="obsidian"
          >
            <ObsidianClockPreview />
          </WidgetCard>

          <WidgetCard
            title="Neon Pulse"
            description="Futuristic AMOLED with cyan glow"
            onPress={() => handleWidgetPress("Neon Pulse")}
            variant="neon"
          >
            <NeonPulsePreview />
          </WidgetCard>

          <WidgetCard
            title="Silent Minimal"
            description="Monochrome, ultra clean, focus-oriented"
            onPress={() => handleWidgetPress("Silent Minimal")}
            variant="silent"
          >
            <SilentMinimalPreview />
          </WidgetCard>

          <WidgetCard
            title="Titanium Core"
            description="Metallic flagship with silver accents"
            onPress={() => handleWidgetPress("Titanium Core")}
            variant="titanium"
          >
            <TitaniumCorePreview />
          </WidgetCard>

          <WidgetCard
            title="Aurora Void"
            description="Cinematic AMOLED with purple glow"
            onPress={() => handleWidgetPress("Aurora Void")}
            variant="aurora"
          >
            <AuroraVoidPreview />
          </WidgetCard>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>More Widgets</Text>
            <Text style={styles.sectionCount}>2 widgets</Text>
          </View>

          <WidgetCard
            title="Zen Weather"
            description="Elegant conditions at a glance"
            onPress={() => handleWidgetPress("Weather")}
          >
            <WeatherPreview />
          </WidgetCard>

          <WidgetCard
            title="Daily Quote"
            description="Inspiration updated daily"
            onPress={() => handleWidgetPress("Quote")}
          >
            <QuotePreview />
          </WidgetCard>
        </View>

        <View style={styles.statusArea}>
          {isCheckingPremium ? (
            <Text style={styles.statusText}>Verifying...</Text>
          ) : isPremium ? (
            <Text style={styles.premiumText}>All widgets unlocked</Text>
          ) : (
            <Text style={styles.freeText}>Try premium free for 3 days • Cancel anytime</Text>
          )}
        </View>
      </ScrollView>

      <PaywallModal
        visible={paywallVisible}
        onClose={() => setPaywallVisible(false)}
      />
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
    paddingHorizontal: 20,
    paddingBottom: 48,
  },
  firstTimeBanner: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(198, 168, 90, 0.08)",
    borderRadius: 16,
    padding: 14,
    marginBottom: 28,
    borderWidth: 1,
    borderColor: "rgba(198, 168, 90, 0.12)",
    gap: 10,
  },
  firstTimeText: {
    flex: 1,
    fontSize: 13,
    color: Colors.text.secondary,
    fontWeight: "500",
  },
  firstTimeDismiss: {
    fontSize: 13,
    fontWeight: "600",
    color: Colors.accent.gold,
    paddingLeft: 8,
  },
  section: {
    marginBottom: 8,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 18,
    paddingHorizontal: 4,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: "600",
    color: Colors.text.tertiary,
    textTransform: "uppercase",
    letterSpacing: 0.8,
  },
  sectionCount: {
    fontSize: 12,
    color: Colors.text.tertiary,
    opacity: 0.6,
  },
  statusArea: {
    alignItems: "center",
    marginTop: 32,
    paddingVertical: 16,
  },
  statusText: {
    fontSize: 14,
    color: Colors.text.tertiary,
  },
  premiumText: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.accent.gold,
  },
  freeText: {
    fontSize: 15,
    color: Colors.text.secondary,
    textAlign: "center",
    fontWeight: "500",
    letterSpacing: 0.2,
  },
});
