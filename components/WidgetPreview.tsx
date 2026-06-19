import React, { useState, useEffect, useMemo, useRef } from "react";
import { StyleSheet, Text, View, Animated } from "react-native";
import { Quote, Sun } from "lucide-react-native";
import Colors from "@/constants/colors";
import { useZen } from "@/context/ZenContext";
import { widgetPreviewBase, getWidgetTheme } from "@/styles/widgetThemes";

const PREVIEW_QUOTES = [
  "Simplicity is the ultimate sophistication",
  "Less but better",
  "Quality is not an act, it is a habit",
  "Design is intelligence made visible",
];

function getDayOfYear(): number {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 0);
  const diff = now.getTime() - start.getTime();
  const oneDay = 1000 * 60 * 60 * 24;
  return Math.floor(diff / oneDay);
}

function formatTime(): string {
  const now = new Date();
  return now.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: false,
  });
}

function formatDate(): string {
  const now = new Date();
  return now.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}

interface ClockPreviewProps {
  variant: "obsidian" | "neon" | "silent" | "titanium" | "aurora";
}

export function ObsidianClockPreview() {
  const [time, setTime] = useState(formatTime());
  const [date] = useState(formatDate());
  const { settings } = useZen();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(formatTime());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();
  }, [fadeAnim]);

  useEffect(() => {
    const breathe = () => {
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.02,
          duration: 3000,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 0.98,
          duration: 3000,
          useNativeDriver: true,
        }),
      ]).start(() => breathe());
    };
    breathe();
    return () => pulseAnim.stopAnimation();
  }, [pulseAnim]);

  const theme = getWidgetTheme("obsidian", settings.clockColor);
  const glowOpacity = settings.glowIntensity === "low" ? 0.08 : settings.glowIntensity === "medium" ? 0.15 : 0.25;

  return (
    <View style={widgetPreviewBase.container}>
      <Animated.View
        style={[
          baseStyles.glowCircles.obsidian,
          { backgroundColor: theme.timeColor, opacity: glowOpacity },
        ]}
      />
      <Animated.Text
        style={[
          widgetPreviewBase.time,
          { color: theme.timeColor, fontWeight: theme.timeWeight, opacity: fadeAnim, transform: [{ scale: pulseAnim }] },
        ]}
      >
        {time}
      </Animated.Text>
      <Text style={widgetPreviewBase.date}>{date}</Text>
    </View>
  );
}

export function NeonPulsePreview() {
  const [time, setTime] = useState(formatTime());
  const { settings } = useZen();
  const scaleAnim = useRef(new Animated.Value(0.95)).current;
  const pulseAnim = useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(formatTime());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    Animated.parallel([
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 6,
        useNativeDriver: true,
      }),
      Animated.timing(pulseAnim, {
        toValue: 1,
        duration: 1200,
        useNativeDriver: true,
      }),
    ]).start();
  }, [scaleAnim, pulseAnim]);

  const theme = getWidgetTheme("neon");
  const neonColor = settings.clockStyle === "neon" ? settings.clockColor : theme.timeColor;
  const glowOpacity = settings.glowIntensity === "low" ? 0.2 : settings.glowIntensity === "medium" ? 0.35 : 0.55;

  return (
    <View style={widgetPreviewBase.container}>
      <Animated.View
        style={[
          baseStyles.glowCircles.neon,
          {
            backgroundColor: neonColor,
            opacity: pulseAnim.interpolate({
              inputRange: [0, 1],
              outputRange: [0.1, glowOpacity],
            }),
            transform: [{ scale: scaleAnim }],
          },
        ]}
      />
      <Animated.Text
        style={[
          widgetPreviewBase.time,
          {
            color: neonColor,
            fontWeight: theme.timeWeight,
            textShadowColor: neonColor,
            textShadowOffset: { width: 0, height: 0 },
            textShadowRadius: 12,
            transform: [{ scale: scaleAnim }],
          },
        ]}
      >
        {time}
      </Animated.Text>
      <Text style={widgetPreviewBase.label}>NEON PULSE</Text>
    </View>
  );
}

export function SilentMinimalPreview() {
  const [time, setTime] = useState(formatTime());
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(formatTime());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  }, [fadeAnim]);

  const theme = getWidgetTheme("silent");

  return (
    <View style={widgetPreviewBase.container}>
      <Animated.Text
        style={[
          widgetPreviewBase.time,
          {
            color: theme.timeColor,
            fontWeight: theme.timeWeight,
            opacity: fadeAnim,
            fontSize: 20,
          },
        ]}
      >
        {time}
      </Animated.Text>
    </View>
  );
}

export function TitaniumCorePreview() {
  const [time, setTime] = useState(formatTime());
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const shineAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(formatTime());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 700,
      useNativeDriver: true,
    }).start();

    const shine = () => {
      Animated.sequence([
        Animated.timing(shineAnim, {
          toValue: 1,
          duration: 2000,
          useNativeDriver: true,
        }),
        Animated.timing(shineAnim, {
          toValue: 0,
          duration: 2000,
          useNativeDriver: true,
        }),
      ]).start(() => shine());
    };
    shine();
    return () => shineAnim.stopAnimation();
  }, [fadeAnim, shineAnim]);

  const theme = getWidgetTheme("titanium");
  const shineOpacity = shineAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.03, 0.12],
  });

  return (
    <View style={widgetPreviewBase.container}>
      <Animated.View
        style={[
          baseStyles.glowCircles.titanium,
          { backgroundColor: theme.timeColor, opacity: shineOpacity },
        ]}
      />
      <Animated.Text
        style={[
          widgetPreviewBase.time,
          {
            color: theme.timeColor,
            fontWeight: theme.timeWeight,
            opacity: fadeAnim,
            fontSize: 21,
            letterSpacing: 1,
          },
        ]}
      >
        {time}
      </Animated.Text>
    </View>
  );
}

export function AuroraVoidPreview() {
  const [time, setTime] = useState(formatTime());
  const { settings } = useZen();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const glowAnim = useRef(new Animated.Value(0.5)).current;

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(formatTime());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();

    const pulse = () => {
      Animated.sequence([
        Animated.timing(glowAnim, {
          toValue: 1,
          duration: 2500,
          useNativeDriver: true,
        }),
        Animated.timing(glowAnim, {
          toValue: 0.3,
          duration: 2500,
          useNativeDriver: true,
        }),
      ]).start(() => pulse());
    };
    pulse();
    return () => glowAnim.stopAnimation();
  }, [fadeAnim, glowAnim]);

  const theme = getWidgetTheme("aurora");
  const auroraColor = settings.clockStyle === "aurora" ? settings.clockColor : theme.timeColor;
  const glowOpacity = settings.glowIntensity === "low" ? 0.1 : settings.glowIntensity === "medium" ? 0.18 : 0.3;

  return (
    <View style={widgetPreviewBase.container}>
      <Animated.View
        style={[
          baseStyles.glowCircles.aurora,
          {
            backgroundColor: auroraColor,
            opacity: glowAnim.interpolate({
              inputRange: [0, 1],
              outputRange: [0.05, glowOpacity],
            }),
          },
        ]}
      />
      <Animated.Text
        style={[
          widgetPreviewBase.time,
          {
            color: auroraColor,
            fontWeight: theme.timeWeight,
            opacity: fadeAnim,
            textShadowColor: theme.textShadowColor,
            textShadowOffset: { width: 0, height: 0 },
            textShadowRadius: theme.textShadowRadius ?? 0,
          },
        ]}
      >
        {time}
      </Animated.Text>
      <Text style={widgetPreviewBase.label}>{theme.labelText}</Text>
    </View>
  );
}

export function WeatherPreview() {
  return (
    <View style={widgetPreviewBase.container}>
      <View style={baseStyles.weatherGlow} />
      <View style={baseStyles.weatherRow}>
        <Sun size={22} color={Colors.accent.gold} />
        <Text style={baseStyles.weatherTemp}>24°C</Text>
      </View>
      <Text style={baseStyles.weatherDesc}>Clear Sky</Text>
    </View>
  );
}

export function QuotePreview() {
  const quoteIndex = useMemo(() => getDayOfYear() % PREVIEW_QUOTES.length, []);
  const quote = PREVIEW_QUOTES[quoteIndex];

  return (
    <View style={widgetPreviewBase.container}>
      <Quote size={12} color={Colors.accent.gold} style={baseStyles.quoteIcon} />
      <Text style={baseStyles.quoteText} numberOfLines={2}>
        "{quote}"
      </Text>
    </View>
  );
}

const baseStyles = StyleSheet.create({
  glowCircles: {
    obsidian: {
      position: "absolute" as const,
      width: 60,
      height: 60,
      borderRadius: 30,
    },
    neon: {
      position: "absolute" as const,
      width: 70,
      height: 70,
      borderRadius: 35,
    },
    titanium: {
      position: "absolute" as const,
      width: 80,
      height: 80,
      borderRadius: 40,
    },
    aurora: {
      position: "absolute" as const,
      width: 90,
      height: 90,
      borderRadius: 45,
    },
  },
  weatherGlow: {
    position: "absolute" as const,
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "rgba(198, 168, 90, 0.1)",
  },
  weatherRow: {
    flexDirection: "row" as const,
    alignItems: "center" as const,
    gap: 6,
    zIndex: 2,
  },
  weatherTemp: {
    fontSize: 18,
    fontWeight: "600",
    color: Colors.accent.gold,
  },
  weatherDesc: {
    fontSize: 8,
    color: Colors.text.tertiary,
    marginTop: 4,
    textTransform: "uppercase" as const,
    letterSpacing: 0.3,
    zIndex: 2,
  },
  quoteIcon: {
    marginBottom: 4,
    opacity: 0.5,
  },
  quoteText: {
    fontSize: 10,
    color: Colors.text.secondary,
    textAlign: "center" as const,
    lineHeight: 14,
    fontStyle: "italic",
    paddingHorizontal: 8,
  },
});
