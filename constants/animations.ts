import { Animated, Easing } from "react-native";

export const AnimDuration = {
  fast: 200,
  normal: 300,
  slow: 500,
  breathing: 800,
  entrance: 1200,
} as const;

export function springPress(anim: Animated.Value): void {
  Animated.sequence([
    Animated.spring(anim, {
      toValue: 0.97,
      friction: 8,
      useNativeDriver: true,
    }),
    Animated.spring(anim, {
      toValue: 1,
      friction: 6,
      useNativeDriver: true,
    }),
  ]).start();
}

export function fadeIn(
  anim: Animated.Value,
  duration: number = AnimDuration.slow,
): void {
  Animated.timing(anim, {
    toValue: 1,
    duration,
    easing: Easing.out(Easing.cubic),
    useNativeDriver: true,
  }).start();
}

export function scaleIn(
  anim: Animated.Value,
  friction: number = 8,
): void {
  Animated.spring(anim, {
    toValue: 1,
    friction,
    useNativeDriver: true,
  }).start();
}

export function breathingPulse(
  anim: Animated.Value,
  minValue: number = 0.98,
  maxValue: number = 1.02,
): void {
  const sequence = Animated.sequence([
    Animated.timing(anim, {
      toValue: maxValue,
      duration: 3000,
      easing: Easing.inOut(Easing.sin),
      useNativeDriver: true,
    }),
    Animated.timing(anim, {
      toValue: minValue,
      duration: 3000,
      easing: Easing.inOut(Easing.sin),
      useNativeDriver: true,
    }),
  ]);

  Animated.loop(sequence).start();
}

export function pressInScale(
  anim: Animated.Value,
  toValue: number = 0.97,
): void {
  Animated.spring(anim, {
    toValue,
    friction: 8,
    useNativeDriver: true,
  }).start();
}

export function pressOutScale(anim: Animated.Value): void {
  Animated.spring(anim, {
    toValue: 1,
    friction: 8,
    useNativeDriver: true,
  }).start();
}
