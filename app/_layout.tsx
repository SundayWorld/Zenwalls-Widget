import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import React, { useEffect } from "react";
import { Platform } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { useBillingConnection } from "@/premium/usePremium";
import { ZenProvider } from "@/context/ZenContext";
import WidgetEngine from "@/widget-engine/WidgetEngine";

void SplashScreen.preventAutoHideAsync();

const queryClient = new QueryClient();

function BillingInitializer() {
  useBillingConnection();
  return null;
}

// eslint-disable-next-line @typescript-eslint/require-await
async function initializeApp() {
  try {
    await WidgetEngine.initialize();
  } catch {
    // Widget engine initializes in degraded mode
  }
}

function RootLayoutNav() {
  return (
    <Stack screenOptions={{ headerBackTitle: "Back" }}>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen
        name="paywall"
        options={{
          presentation: "modal",
          headerShown: false,
        }}
      />
    </Stack>
  );
}

export default function RootLayout() {
  useEffect(() => {
    const init = async () => {
      await initializeApp();
      await SplashScreen.hideAsync();
    };
    void init();
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <GestureHandlerRootView>
        <ZenProvider>
          <BillingInitializer />
          <RootLayoutNav />
        </ZenProvider>
      </GestureHandlerRootView>
    </QueryClientProvider>
  );
}
