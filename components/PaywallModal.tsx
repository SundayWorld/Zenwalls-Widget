import React, { useCallback, useRef, useState } from "react";
import {
  Modal,
  View,
  Text,
  Pressable,
  StyleSheet,
  Animated,
  Platform,
  ActivityIndicator,
  Alert,
} from "react-native";
import { X, Star, Check } from "lucide-react-native";
import Colors from "@/constants/colors";
import { usePremium } from "@/premium/usePremium";
import * as Haptics from "expo-haptics";

interface PaywallModalProps {
  visible: boolean;
  onClose: () => void;
}

type PlanType = "yearly" | "monthly";

export default function PaywallModal({ visible, onClose }: PaywallModalProps) {
  const { purchaseMonthly, purchaseYearly, isPurchasing, isReady, isOnline } = usePremium();
  const [selectedPlan, setSelectedPlan] = useState<PlanType>("yearly");
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.9)).current;

  React.useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 250,
          useNativeDriver: true,
        }),
        Animated.spring(scaleAnim, {
          toValue: 1,
          friction: 8,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      fadeAnim.setValue(0);
      scaleAnim.setValue(0.9);
    }
  }, [visible, fadeAnim, scaleAnim]);

  const handleClose = useCallback(() => {
    if (Platform.OS !== "web") {
      void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    onClose();
  }, [onClose]);

  const handlePurchase = useCallback(async () => {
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
      const result = selectedPlan === "yearly" ? await purchaseYearly() : await purchaseMonthly();
      if (result.success) {
        if (Platform.OS !== "web") {
          void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        }
        Alert.alert("Welcome to Premium", "Your subscription is now active!", [
          { text: "Continue", onPress: onClose },
        ]);
      } else if (result.error) {
        Alert.alert("Purchase Failed", result.error);
      }
    } catch {
      Alert.alert("Error", "Something went wrong. Please try again.");
    }
  }, [isOnline, isReady, selectedPlan, purchaseYearly, purchaseMonthly, onClose]);

  const canPurchase = isReady && isOnline && !isPurchasing;

  return (
    <Modal visible={visible} transparent animationType="none" onRequestClose={handleClose}>
      <Animated.View style={[styles.overlay, { opacity: fadeAnim }]}>
        <Pressable style={styles.backdrop} onPress={handleClose}>
          <View />
        </Pressable>

        <Animated.View style={[styles.container, { transform: [{ scale: scaleAnim }] }]}>
          <View style={styles.header}>
            <Pressable style={styles.closeBtn} onPress={handleClose}>
              <X size={20} color={Colors.text.secondary} />
            </Pressable>
          </View>

          <Text style={styles.title}>Unlock ZenWalls Elite</Text>
          <Text style={styles.subtitle}>
            Access premium widgets, elite clocks, and personalization
          </Text>

          <View style={styles.plans}>
            <Pressable
              style={[styles.planCard, selectedPlan === "yearly" && styles.planCardActive]}
              onPress={() => {
                setSelectedPlan("yearly");
                if (Platform.OS !== "web") {
                  void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                }
              }}
            >
              <View style={styles.planTop}>
                <View style={styles.planRadio}>
                  {selectedPlan === "yearly" && <View style={styles.planRadioInner} />}
                </View>
                <View style={styles.planInfo}>
                  <View style={styles.planNameRow}>
                    <Text style={styles.planName}>Yearly</Text>
                    <View style={styles.popularBadge}>
                      <Star size={10} color={Colors.amoled.background} />
                      <Text style={styles.popularText}>Most Popular</Text>
                    </View>
                  </View>
                  <Text style={styles.planPrice}>$7.99 / year</Text>
                </View>
              </View>
              <Text style={styles.planSave}>Save 67%</Text>
            </Pressable>

            <Pressable
              style={[styles.planCard, selectedPlan === "monthly" && styles.planCardActive]}
              onPress={() => {
                setSelectedPlan("monthly");
                if (Platform.OS !== "web") {
                  void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                }
              }}
            >
              <View style={styles.planTop}>
                <View style={styles.planRadio}>
                  {selectedPlan === "monthly" && <View style={styles.planRadioInner} />}
                </View>
                <View style={styles.planInfo}>
                  <Text style={styles.planName}>Monthly</Text>
                  <Text style={styles.planPrice}>$1.99 / month</Text>
                </View>
              </View>
            </Pressable>
          </View>

          <View style={styles.features}>
            <View style={styles.featureRow}>
              <Check size={14} color={Colors.accent.gold} />
              <Text style={styles.featureText}>3-day free trial included</Text>
            </View>
            <View style={styles.featureRow}>
              <Check size={14} color={Colors.accent.gold} />
              <Text style={styles.featureText}>Cancel anytime</Text>
            </View>
          </View>

          <Pressable
            style={[styles.ctaButton, !canPurchase && styles.ctaDisabled]}
            onPress={handlePurchase}
            disabled={!canPurchase}
          >
            {isPurchasing ? (
              <ActivityIndicator color={Colors.amoled.background} />
            ) : (
              <Text style={styles.ctaText}>Start Free Trial</Text>
            )}
          </Pressable>

          <Pressable style={styles.secondaryBtn} onPress={handleClose}>
            <Text style={styles.secondaryText}>Maybe later</Text>
          </Pressable>

          <Text style={styles.legalText}>No charge today • Cancel anytime</Text>
        </Animated.View>
      </Animated.View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.75)",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 1,
  },
  container: {
    width: "100%",
    maxWidth: 360,
    backgroundColor: "#0A0A0A",
    borderRadius: 28,
    padding: 24,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
    zIndex: 2,
  },
  header: {
    alignItems: "flex-end",
    marginBottom: 8,
  },
  closeBtn: {
    padding: 4,
  },
  title: {
    fontSize: 26,
    fontWeight: "800",
    color: Colors.text.primary,
    textAlign: "center",
    marginBottom: 8,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 14,
    color: Colors.text.secondary,
    textAlign: "center",
    marginBottom: 24,
    lineHeight: 20,
  },
  plans: {
    gap: 10,
    marginBottom: 20,
  },
  planCard: {
    backgroundColor: "#111111",
    borderRadius: 18,
    padding: 16,
    borderWidth: 1.5,
    borderColor: "rgba(255,255,255,0.06)",
  },
  planCardActive: {
    borderColor: Colors.accent.gold,
    backgroundColor: "rgba(198, 168, 90, 0.06)",
  },
  planTop: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  planRadio: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: Colors.text.tertiary,
    justifyContent: "center",
    alignItems: "center",
  },
  planRadioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: Colors.accent.gold,
  },
  planInfo: {
    flex: 1,
  },
  planNameRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 2,
  },
  planName: {
    fontSize: 16,
    fontWeight: "700",
    color: Colors.text.primary,
  },
  popularBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: Colors.accent.gold,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },
  popularText: {
    fontSize: 10,
    fontWeight: "700",
    color: Colors.amoled.background,
  },
  planPrice: {
    fontSize: 14,
    color: Colors.text.secondary,
  },
  planSave: {
    fontSize: 12,
    fontWeight: "600",
    color: Colors.status.success,
    marginTop: 6,
    marginLeft: 32,
  },
  features: {
    gap: 8,
    marginBottom: 20,
    alignItems: "center",
  },
  featureRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  featureText: {
    fontSize: 13,
    color: Colors.text.secondary,
  },
  ctaButton: {
    backgroundColor: "#FFD700",
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: "center",
    marginBottom: 12,
  },
  ctaDisabled: {
    opacity: 0.5,
  },
  ctaText: {
    fontSize: 17,
    fontWeight: "800",
    color: Colors.amoled.background,
  },
  secondaryBtn: {
    alignItems: "center",
    paddingVertical: 8,
    marginBottom: 12,
  },
  secondaryText: {
    fontSize: 15,
    fontWeight: "500",
    color: Colors.text.tertiary,
  },
  legalText: {
    fontSize: 12,
    color: Colors.text.tertiary,
    textAlign: "center",
  },
});
