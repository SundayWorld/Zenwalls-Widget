import React, { useCallback, useRef } from "react";
import { StyleSheet, Text, View, Pressable, ScrollView, ActivityIndicator, Alert, Platform, Animated } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { router } from "expo-router";
import { X, Crown, Check, Sparkles, WifiOff, Clock, Quote, Cloud, Star } from "lucide-react-native";
import Colors from "@/constants/colors";
import { usePremium } from "@/premium/usePremium";
import { StatusBar } from "expo-status-bar";
import * as Haptics from "expo-haptics";

export default function PaywallScreen() {
  const insets = useSafeAreaInsets();
  const { purchaseMonthly, purchaseYearly, isPurchasing, isLoadingProducts, isReady, isOnline } = usePremium();

  const yearlyScale = useRef(new Animated.Value(1)).current;
  const monthlyScale = useRef(new Animated.Value(1)).current;

  const handleClose = useCallback(() => {
    if (Platform.OS !== "web") {
      void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    router.back();
  }, []);

  const animatePress = (anim: Animated.Value) => {
    Animated.sequence([
      Animated.spring(anim, { toValue: 0.96, useNativeDriver: true, friction: 8 }),
      Animated.spring(anim, { toValue: 1, useNativeDriver: true, friction: 8 }),
    ]).start();
  };

  const handlePurchaseMonthly = useCallback(async () => {
    animatePress(monthlyScale);
    if (Platform.OS !== "web") {
      void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }

    if (!isOnline) {
      Alert.alert("No Internet", "Please check your internet connection and try again.");
      return;
    }

    if (!isReady) {
      Alert.alert("Not Ready", "Premium is not available yet. Please try again in a moment.");
      return;
    }

    try {
      const result = await purchaseMonthly();
      if (result.success) {
        if (Platform.OS !== "web") {
          void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        }
        Alert.alert("Welcome to Premium", "Your subscription is now active!", [
          { text: "Continue", onPress: () => router.back() },
        ]);
      } else if (result.error) {
        Alert.alert("Purchase Failed", result.error);
      }
    } catch {
      Alert.alert("Error", "Something went wrong. Please try again.");
    }
  }, [isOnline, isReady, purchaseMonthly, monthlyScale]);

  const handlePurchaseYearly = useCallback(async () => {
    animatePress(yearlyScale);
    if (Platform.OS !== "web") {
      void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }

    if (!isOnline) {
      Alert.alert("No Internet", "Please check your internet connection and try again.");
      return;
    }

    if (!isReady) {
      Alert.alert("Not Ready", "Premium is not available yet. Please try again in a moment.");
      return;
    }

    try {
      const result = await purchaseYearly();
      if (result.success) {
        if (Platform.OS !== "web") {
          void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        }
        Alert.alert("Welcome to Premium", "Your subscription is now active!", [
          { text: "Continue", onPress: () => router.back() },
        ]);
      } else if (result.error) {
        Alert.alert("Purchase Failed", result.error);
      }
    } catch {
      Alert.alert("Error", "Something went wrong. Please try again.");
    }
  }, [isOnline, isReady, purchaseYearly, yearlyScale]);

  const canPurchase = isReady && isOnline && !isPurchasing;

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <StatusBar style="light" />

      <View style={styles.header}>
        <Pressable style={({ pressed }) => [styles.closeButton, pressed && styles.buttonPressed]} onPress={handleClose}>
          <X size={24} color={Colors.text.primary} />
        </Pressable>
      </View>

      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.badgeContainer}>
          <View style={styles.trialBadge}>
            <Sparkles size={14} color={Colors.amoled.background} />
            <Text style={styles.trialBadgeText}>3-Day Free Trial</Text>
          </View>
        </View>

        <Text style={styles.title}>Make Your Screen Feel Premium</Text>
        <Text style={styles.subtitle}>Transform your home screen with exclusive AMOLED designs</Text>

        <View style={styles.previewSection}>
          <View style={styles.previewGlow} />
          <View style={styles.previewRow}>
            <View style={styles.previewWidget}>
              <View style={styles.previewWidgetInner}>
                <View style={styles.previewWidgetGlow} />
                <Clock size={20} color={Colors.text.primary} />
                <Text style={styles.previewTime}>10:28</Text>
              </View>
              <Text style={styles.previewLabel}>Clock</Text>
            </View>

            <View style={styles.previewWidget}>
              <View style={styles.previewWidgetInner}>
                <View style={[styles.previewWidgetGlow, styles.previewWidgetGlowGold]} />
                <Cloud size={20} color={Colors.accent.gold} />
                <Text style={styles.previewTemp}>27°</Text>
              </View>
              <Text style={styles.previewLabel}>Weather</Text>
            </View>

            <View style={styles.previewWidget}>
              <View style={styles.previewWidgetInner}>
                <View style={styles.previewWidgetGlow} />
                <Quote size={18} color={Colors.text.secondary} />
                <Text style={styles.previewQuoteText}>"..."</Text>
              </View>
              <Text style={styles.previewLabel}>Quotes</Text>
            </View>
          </View>
        </View>

        <View style={styles.featuresContainer}>
          <View style={styles.featureItem}>
            <View style={styles.featureIcon}>
              <Check size={14} color={Colors.accent.gold} />
            </View>
            <Text style={styles.featureText}>Obsidian Clock with breathing glow</Text>
          </View>
          <View style={styles.featureItem}>
            <View style={styles.featureIcon}>
              <Check size={14} color={Colors.accent.gold} />
            </View>
            <Text style={styles.featureText}>Daily inspirational quotes</Text>
          </View>
          <View style={styles.featureItem}>
            <View style={styles.featureIcon}>
              <Check size={14} color={Colors.accent.gold} />
            </View>
            <Text style={styles.featureText}>Elegant weather display</Text>
          </View>
          <View style={styles.featureItem}>
            <View style={styles.featureIcon}>
              <Check size={14} color={Colors.accent.gold} />
            </View>
            <Text style={styles.featureText}>Premium AMOLED designs</Text>
          </View>
        </View>

        {!isOnline && (
          <View style={styles.offlineBanner}>
            <WifiOff size={18} color={Colors.status.error} />
            <Text style={styles.offlineText}>No internet connection</Text>
          </View>
        )}

        {isLoadingProducts ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator color={Colors.accent.gold} size="large" />
            <Text style={styles.loadingText}>Loading pricing...</Text>
          </View>
        ) : !isReady ? (
          <View style={styles.loadingContainer}>
            <Crown size={32} color={Colors.text.tertiary} />
            <Text style={styles.notReadyText}>Premium not available yet</Text>
            <Text style={styles.notReadySubtext}>Please check your connection and try again</Text>
          </View>
        ) : (
          <View style={styles.pricingContainer}>
            <Animated.View style={[styles.pricingCard, styles.pricingCardHighlight, { transform: [{ scale: yearlyScale }] }]}>
              <View style={styles.popularBadgeAbsolute}>
                <Star size={10} color={Colors.amoled.background} />
                <Text style={styles.popularBadgeText}>Most Popular</Text>
              </View>

              <View style={styles.pricingHeader}>
                <View style={styles.pricingIconContainer}>
                  <Crown size={20} color={Colors.accent.gold} />
                </View>
                <View>
                  <Text style={[styles.pricingTitle, styles.pricingTitleHighlight]}>Yearly</Text>
                  <Text style={styles.pricingSubtitle}>Best value</Text>
                </View>
              </View>

              <View style={styles.priceRow}>
                <Text style={[styles.pricingPrice, styles.pricingPriceHighlight]}>$7.99</Text>
                <Text style={styles.pricingPeriod}>/year</Text>
              </View>

              <Text style={styles.savingsText}>Save 67%</Text>

              <Pressable
                style={({ pressed }) => [
                  styles.selectButton,
                  styles.selectButtonHighlight,
                  pressed && styles.buttonPressed,
                  !canPurchase && styles.buttonDisabled,
                ]}
                onPress={handlePurchaseYearly}
                disabled={!canPurchase}
              >
                {isPurchasing ? (
                  <ActivityIndicator color={Colors.amoled.background} />
                ) : (
                  <Text style={[styles.selectButtonText, styles.selectButtonTextHighlight]}>Start Free Trial</Text>
                )}
              </Pressable>
            </Animated.View>

            <Animated.View style={[styles.pricingCard, { transform: [{ scale: monthlyScale }] }]}>
              <View style={styles.pricingHeader}>
                <View style={[styles.pricingIconContainer, styles.pricingIconMuted]}>
                  <Crown size={18} color={Colors.text.tertiary} />
                </View>
                <View>
                  <Text style={styles.pricingTitle}>Monthly</Text>
                  <Text style={styles.pricingSubtitleMuted}>Flexible</Text>
                </View>
              </View>

              <View style={styles.priceRow}>
                <Text style={styles.pricingPrice}>$1.99</Text>
                <Text style={styles.pricingPeriod}>/month</Text>
              </View>

              <Pressable
                style={({ pressed }) => [
                  styles.selectButton,
                  styles.selectButtonSecondary,
                  pressed && styles.buttonPressed,
                  !canPurchase && styles.buttonDisabled,
                ]}
                onPress={handlePurchaseMonthly}
                disabled={!canPurchase}
              >
                {isPurchasing ? (
                  <ActivityIndicator color={Colors.text.primary} />
                ) : (
                  <Text style={styles.selectButtonText}>Start Free Trial</Text>
                )}
              </Pressable>
            </Animated.View>
          </View>
        )}

        <View style={styles.ctaContainer}>
          <View style={styles.guaranteeRow}>
            <Crown size={14} color={Colors.accent.gold} />
            <Text style={styles.guaranteeText}>3-day free trial</Text>
          </View>
          <Text style={styles.noChargeText}>Cancel anytime • No charge today</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.amoled.background,
  },
  header: {
    flexDirection: "row",
    justifyContent: "flex-end",
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  closeButton: {
    padding: 8,
    borderRadius: 20,
  },
  buttonPressed: {
    opacity: 0.7,
    transform: [{ scale: 0.96 }],
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingBottom: 40,
  },
  badgeContainer: {
    alignItems: "center",
    marginBottom: 20,
  },
  trialBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: Colors.accent.gold,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 24,
    shadowColor: Colors.accent.gold,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  trialBadgeText: {
    fontSize: 14,
    fontWeight: "700",
    color: Colors.amoled.background,
  },
  title: {
    fontSize: 34,
    fontWeight: "800",
    color: Colors.text.primary,
    textAlign: "center",
    marginBottom: 12,
    letterSpacing: -0.8,
  },
  subtitle: {
    fontSize: 15,
    color: Colors.text.secondary,
    textAlign: "center",
    marginBottom: 28,
    paddingHorizontal: 20,
  },
  previewSection: {
    marginBottom: 28,
    position: "relative",
  },
  previewGlow: {
    position: "absolute",
    top: "50%",
    left: "50%",
    width: 200,
    height: 100,
    marginLeft: -100,
    marginTop: -50,
    backgroundColor: "rgba(198, 168, 90, 0.08)",
    borderRadius: 50,
    filter: "blur(40px)",
  },
  previewRow: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 14,
  },
  previewWidget: {
    alignItems: "center",
  },
  previewWidgetInner: {
    width: 80,
    height: 80,
    borderRadius: 24,
    backgroundColor: "#111111",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.06)",
    position: "relative",
    overflow: "hidden",
  },
  previewWidgetGlow: {
    position: "absolute",
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(198, 168, 90, 0.1)",
  },
  previewWidgetGlowGold: {
    backgroundColor: "rgba(198, 168, 90, 0.15)",
  },
  previewTime: {
    fontSize: 14,
    fontWeight: "300",
    color: Colors.text.primary,
    marginTop: 4,
  },
  previewTemp: {
    fontSize: 16,
    fontWeight: "600",
    color: Colors.accent.gold,
    marginTop: 4,
  },
  previewQuoteText: {
    fontSize: 12,
    color: Colors.text.secondary,
    marginTop: 4,
  },
  previewLabel: {
    fontSize: 12,
    color: Colors.text.tertiary,
    fontWeight: "500",
  },
  featuresContainer: {
    backgroundColor: "#111111",
    borderRadius: 24,
    padding: 22,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.05)",
  },
  featureItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
  },
  featureIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "rgba(198, 168, 90, 0.12)",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },
  featureText: {
    fontSize: 15,
    color: Colors.text.primary,
    fontWeight: "400",
  },
  offlineBanner: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: "rgba(239, 83, 80, 0.1)",
    borderRadius: 14,
    padding: 14,
    marginBottom: 24,
  },
  offlineText: {
    fontSize: 14,
    fontWeight: "500",
    color: Colors.status.error,
  },
  loadingContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 48,
    marginBottom: 24,
  },
  loadingText: {
    fontSize: 16,
    color: Colors.text.secondary,
    marginTop: 16,
  },
  notReadyText: {
    fontSize: 18,
    fontWeight: "600",
    color: Colors.text.primary,
    marginTop: 16,
    marginBottom: 6,
  },
  notReadySubtext: {
    fontSize: 14,
    color: Colors.text.secondary,
  },
  pricingContainer: {
    gap: 14,
    marginBottom: 24,
  },
  pricingCard: {
    backgroundColor: "#111111",
    borderRadius: 24,
    padding: 22,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.06)",
  },
  pricingCardHighlight: {
    borderColor: Colors.accent.gold,
    backgroundColor: "rgba(198, 168, 90, 0.05)",
    position: "relative",
    shadowColor: Colors.accent.gold,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 4,
  },
  popularBadgeAbsolute: {
    position: "absolute",
    top: -1,
    right: 20,
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: Colors.accent.gold,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10,
  },
  popularBadgeText: {
    fontSize: 11,
    fontWeight: "700",
    color: Colors.amoled.background,
    letterSpacing: 0.5,
  },
  pricingHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    marginBottom: 14,
  },
  pricingIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: "rgba(198, 168, 90, 0.12)",
    justifyContent: "center",
    alignItems: "center",
  },
  pricingIconMuted: {
    backgroundColor: "rgba(255,255,255,0.05)",
  },
  pricingTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: Colors.text.primary,
  },
  pricingTitleHighlight: {
    color: Colors.accent.gold,
  },
  pricingSubtitle: {
    fontSize: 13,
    color: Colors.status.success,
    marginTop: 2,
    fontWeight: "600",
  },
  pricingSubtitleMuted: {
    fontSize: 13,
    color: Colors.text.tertiary,
    marginTop: 2,
  },
  priceRow: {
    flexDirection: "row",
    alignItems: "baseline",
    marginBottom: 4,
  },
  pricingPrice: {
    fontSize: 40,
    fontWeight: "800",
    color: Colors.text.primary,
    letterSpacing: -1,
  },
  pricingPriceHighlight: {
    color: Colors.accent.gold,
  },
  pricingPeriod: {
    fontSize: 15,
    color: Colors.text.secondary,
    marginLeft: 4,
  },
  savingsText: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.status.success,
    marginBottom: 18,
  },
  selectButton: {
    borderRadius: 16,
    paddingVertical: 18,
    alignItems: "center",
  },
  selectButtonSecondary: {
    backgroundColor: "rgba(255,255,255,0.08)",
    marginTop: 8,
  },
  selectButtonHighlight: {
    backgroundColor: Colors.accent.gold,
    shadowColor: Colors.accent.gold,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 4,
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  selectButtonText: {
    fontSize: 17,
    fontWeight: "700",
    color: Colors.text.primary,
  },
  selectButtonTextHighlight: {
    color: Colors.amoled.background,
  },
  ctaContainer: {
    alignItems: "center",
    marginTop: 8,
  },
  guaranteeRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  guaranteeText: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.accent.gold,
  },
  noChargeText: {
    fontSize: 13,
    color: Colors.text.tertiary,
    marginTop: 8,
  },
});
