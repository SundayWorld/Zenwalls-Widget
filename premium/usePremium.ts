import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useEffect, useState, useCallback } from "react";
import { Platform } from "react-native";
import { billingService, PricingInfo, PurchaseResult } from "./billingService";
import { premiumManager } from "./PremiumManager";
import NetInfo from '@react-native-community/netinfo';

const PREMIUM_QUERY_KEY = ["premium", "status"];
const PRODUCTS_QUERY_KEY = ["premium", "products"];

const TEST_PREMIUM = true;

export function usePremium() {
  const queryClient = useQueryClient();
  const [isOnline, setIsOnline] = useState(true);

  useEffect(() => {
  const unsubscribe = NetInfo.addEventListener(state => {
    const online = !!state.isConnected;

    billingService.setOnlineStatus(online);
    setIsOnline(online);
  });

  return unsubscribe;
}, []);

  const { data: isPremium = false, isLoading: isCheckingPremium } = useQuery({
    queryKey: PREMIUM_QUERY_KEY,
    queryFn: async () => {
      if (Platform.OS !== "android") return false;
      return await billingService.isPremium();
    },
    staleTime: 5 * 60 * 1000,
  });

  const { data: pricing, isLoading: isLoadingProducts } = useQuery({
    queryKey: PRODUCTS_QUERY_KEY,
    queryFn: async (): Promise<PricingInfo> => {
      if (Platform.OS !== "android") return { monthly: null, yearly: null };
      return billingService.getPricing();
    },
    staleTime: 30 * 60 * 1000,
  });

  const { data: isReady } = useQuery({
    queryKey: ["premium", "ready"],
    queryFn: async () => {
      if (Platform.OS !== "android") return false;
      return billingService.isReady();
    },
    staleTime: 30 * 60 * 1000,
  });

  const purchaseMonthlyMutation = useMutation({
    mutationFn: billingService.purchaseMonthly.bind(billingService),
    onSuccess: (result: PurchaseResult) => {
      if (result.success) {
        void queryClient.invalidateQueries({ queryKey: PREMIUM_QUERY_KEY });
      }
    },
  });

  const purchaseYearlyMutation = useMutation({
    mutationFn: billingService.purchaseYearly.bind(billingService),
    onSuccess: (result: PurchaseResult) => {
      if (result.success) {
        void queryClient.invalidateQueries({ queryKey: PREMIUM_QUERY_KEY });
      }
    },
  });

  const restoreMutation = useMutation({
    mutationFn: billingService.restorePurchases.bind(billingService),
    onSuccess: (result: PurchaseResult) => {
      if (result.success) {
        void queryClient.invalidateQueries({ queryKey: PREMIUM_QUERY_KEY });
      }
    },
  });

  const refreshPremiumStatus = useCallback(async () => {
    await queryClient.invalidateQueries({ queryKey: PREMIUM_QUERY_KEY });
  }, [queryClient]);

  return {
  isPremium: TEST_PREMIUM || isPremium,
    isCheckingPremium,
    pricing: pricing ?? { monthly: null, yearly: null },
    isLoadingProducts,
    isReady: isReady ?? false,
    isOnline,
    purchaseMonthly: purchaseMonthlyMutation.mutateAsync,
    purchaseYearly: purchaseYearlyMutation.mutateAsync,
    restorePurchases: restoreMutation.mutateAsync,
    isPurchasing: purchaseMonthlyMutation.isPending || purchaseYearlyMutation.isPending,
    isRestoring: restoreMutation.isPending,
    refreshPremiumStatus,
  };
}

export function useBillingConnection() {
  const queryClient = useQueryClient();

  useEffect(() => {
    if (Platform.OS !== "android") return;

    const initializeBilling = async () => {
      try {
        await billingService.initialize();
        void queryClient.invalidateQueries({ queryKey: ["premium"] });
      } catch (error) {
        console.log("[useBillingConnection] Initialization error:", error);
      }
    };

    void initializeBilling();

    return () => {
      void premiumManager.disconnect();
    };
  }, [queryClient]);
}
