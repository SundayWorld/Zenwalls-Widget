import React from "react";
import { StyleSheet, Text, View } from "react-native";
import Colors from "@/constants/colors";
import Typography from "@/constants/typography";

export default function HeroSection() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>ZenWalls</Text>
      <Text style={styles.subtitle}>Premium widgets for your home screen</Text>
      <View style={styles.divider} />
      <Text style={styles.heroTitle}>Make Your Screen Feel Premium</Text>
      <Text style={styles.heroSubtext}>
        Minimal widgets designed for focus, calm and style.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    marginBottom: 36,
    paddingHorizontal: 8,
  },
  title: {
    fontSize: Typography.size.hero,
    fontWeight: Typography.weight.heavy,
    color: Colors.text.primary,
    letterSpacing: Typography.letterSpacing.tight,
    marginBottom: 10,
  },
  subtitle: {
    fontSize: Typography.size.caption,
    color: Colors.accent.gold,
    fontWeight: Typography.weight.medium,
    letterSpacing: Typography.letterSpacing.wide,
    marginBottom: 20,
  },
  divider: {
    width: 32,
    height: 2,
    backgroundColor: "rgba(198, 168, 90, 0.3)",
    borderRadius: 1,
    marginBottom: 20,
  },
  heroTitle: {
    fontSize: Typography.size.h2,
    fontWeight: Typography.weight.bold,
    color: Colors.text.primary,
    letterSpacing: Typography.letterSpacing.normal,
    marginBottom: 8,
    textAlign: "center",
    paddingHorizontal: 20,
  },
  heroSubtext: {
    fontSize: Typography.size.body,
    color: Colors.text.secondary,
    textAlign: "center",
    lineHeight: Typography.lineHeight.relaxed * Typography.size.body,
    paddingHorizontal: 20,
  },
});
