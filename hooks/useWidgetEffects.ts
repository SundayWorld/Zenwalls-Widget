import { useRef, useEffect, useCallback } from "react";
import { Animated, Platform } from "react-native";
import * as Haptics from "expo-haptics";
import { AnimDuration } from "@/constants/animations";

export function usePressAnimation() {
  const scale = useRef(new Animated.Value(1)).current;

  const onPressIn = useCallback(() => {
    Animated.spring(scale, {
      toValue: 0.97,
      friction: 8,
      useNativeDriver: true,
    }).start();
  }, [scale]);

  const onPressOut = useCallback(() => {
    Animated.spring(scale, {
      toValue: 1,
      friction: 6,
      useNativeDriver: true,
    }).start();
  }, [scale]);

  return { scale, onPressIn, onPressOut };
}

export function useEntranceAnimation(delay: number = 0) {
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(20)).current;

  useEffect(() => {
    const timeout = setTimeout(() => {
      Animated.parallel([
        Animated.timing(opacity, {
          toValue: 1,
          duration: AnimDuration.slow,
          useNativeDriver: true,
        }),
        Animated.timing(translateY, {
          toValue: 0,
          duration: AnimDuration.slow,
          useNativeDriver: true,
        }),
      ]).start();
    }, delay);

    return () => clearTimeout(timeout);
  }, [opacity, translateY, delay]);

  return { opacity, translateY };
}

export function useBreathingEffect(
  minScale: number = 0.98,
  maxScale: number = 1.02,
  durationMs: number = 4000,
) {
  const breathing = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const breathe = () => {
      Animated.sequence([
        Animated.timing(breathing, {
          toValue: maxScale,
          duration: durationMs,
          useNativeDriver: true,
        }),
        Animated.timing(breathing, {
          toValue: minScale,
          duration: durationMs,
          useNativeDriver: true,
        }),
      ]).start(() => breathe());
    };

    breathe();

    return () => {
      breathing.stopAnimation();
    };
  }, [breathing, minScale, maxScale, durationMs]);

  return breathing;
}

export function useLightHaptics() {
  return useCallback(() => {
    if (Platform.OS !== "web") {
      void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
  }, []);
}

export function useMediumHaptics() {
  return useCallback(() => {
    if (Platform.OS !== "web") {
      void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }
  }, []);
}
