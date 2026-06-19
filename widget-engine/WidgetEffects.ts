import { Animated, Easing } from "react-native";
import { BreathingConfig } from "./WidgetScheduler";

/**
 * WidgetEffects — Reusable animation helpers for widget previews and effects.
 * All effects are lightweight, battery-efficient, and interruptible.
 */
const WidgetEffects = {
  // ─── Breathing Effect ──────────────────────────────────────────

  /**
   * Start a continuous breathing (scale) animation loop.
   * Returns a cleanup function that stops the animation.
   */
  startBreathing(
    anim: Animated.Value,
    config: BreathingConfig = {
      minScale: 0.98,
      maxScale: 1.02,
      durationMs: 4000,
    },
  ): () => void {
    let running = true;

    const breathe = () => {
      if (!running) return;

      Animated.sequence([
        Animated.timing(anim, {
          toValue: config.maxScale,
          duration: config.durationMs,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
        Animated.timing(anim, {
          toValue: config.minScale,
          duration: config.durationMs,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
      ]).start(() => {
        if (running) breathe();
      });
    };

    breathe();

    return () => {
      running = false;
      anim.stopAnimation();
    };
  },

  // ─── Glow Pulse ───────────────────────────────────────────────

  /**
   * Start a continuous glow pulse (opacity) animation loop.
   */
  startGlowPulse(
    anim: Animated.Value,
    config: { minOpacity?: number; maxOpacity?: number; durationMs?: number } = {},
  ): () => void {
    const minOpacity = config.minOpacity ?? 0.05;
    const maxOpacity = config.maxOpacity ?? 0.25;
    const durationMs = config.durationMs ?? 3000;
    let running = true;

    const pulse = () => {
      if (!running) return;

      Animated.sequence([
        Animated.timing(anim, {
          toValue: maxOpacity,
          duration: durationMs,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
        Animated.timing(anim, {
          toValue: minOpacity,
          duration: durationMs,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
      ]).start(() => {
        if (running) pulse();
      });
    };

    pulse();

    return () => {
      running = false;
      anim.stopAnimation();
    };
  },

  // ─── Fade In ──────────────────────────────────────────────────

  /**
   * One-shot fade-in animation.
   */
  startFadeIn(
    anim: Animated.Value,
    durationMs: number = 800,
  ): void {
    Animated.timing(anim, {
      toValue: 1,
      duration: durationMs,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
  },

  // ─── Spring Press ─────────────────────────────────────────────

  /**
   * Trigger a spring press animation (scale down then back).
   */
  triggerPressAnimation(anim: Animated.Value): void {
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
  },

  // ─── Spring Scale In ──────────────────────────────────────────

  /**
   * One-shot spring scale-in animation.
   */
  startScaleIn(
    anim: Animated.Value,
    friction: number = 8,
  ): void {
    Animated.spring(anim, {
      toValue: 1,
      friction,
      useNativeDriver: true,
    }).start();
  },

  // ─── Shine Sweep ──────────────────────────────────────────────

  /**
   * Start a continuous shine sweep (opacity oscillation) for metallic effects.
   */
  startShineSweep(
    anim: Animated.Value,
    durationMs: number = 4000,
  ): () => void {
    let running = true;

    const sweep = () => {
      if (!running) return;

      Animated.sequence([
        Animated.timing(anim, {
          toValue: 1,
          duration: durationMs / 2,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
        Animated.timing(anim, {
          toValue: 0,
          duration: durationMs / 2,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
      ]).start(() => {
        if (running) sweep();
      });
    };

    sweep();

    return () => {
      running = false;
      anim.stopAnimation();
    };
  },

  // ─── Glow Opacity Resolver ────────────────────────────────────

  /**
   * Resolve glow opacity based on intensity setting.
   */
  resolveGlowOpacity(
    intensity: "low" | "medium" | "high",
    low: number = 0.08,
    medium: number = 0.15,
    high: number = 0.25,
  ): number {
    switch (intensity) {
      case "low": return low;
      case "medium": return medium;
      case "high": return high;
    }
  },
};

export default WidgetEffects;
