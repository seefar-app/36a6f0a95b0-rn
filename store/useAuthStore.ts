import { create } from "zustand";
import type { User, Subscription, PaymentMethod } from "@/types";

interface AuthState {
  user: User | null;
  subscription: Subscription | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  biometricEnabled: boolean;
  
  login: (email: string, password: string) => Promise<boolean>;
  signup: (email: string, password: string, firstName: string, lastName: string) => Promise<boolean>;
  logout: () => void;
  setBiometricEnabled: (enabled: boolean) => void;
  updateSubscription: (tier: Subscription["tier"]) => void;
}

const mockUser: User = {
  id: "user1",
  email: "alex@example.com",
  firstName: "Alex",
  lastName: "Johnson",
  avatar: "https://randomuser.me/api/portraits/men/32.jpg",
  subscriptionTier: "premium",
  createdAt: new Date("2023-06-15"),
  updatedAt: new Date(),
  preferences: {
    autoplayEnabled: true,
    downloadQuality: "1080p",
    streamingQuality: "auto",
    dataSaverMode: false,
    notifications: true,
    language: "en",
  },
};

const mockSubscription: Subscription = {
  id: "sub1",
  userId: "user1",
  tier: "premium",
  status: "active",
  startDate: new Date("2024-01-01"),
  endDate: new Date("2025-01-01"),
  paymentMethod: {
    id: "pm1",
    type: "card",
    last4: "4242",
    brand: "Visa",
    expiryMonth: 12,
    expiryYear: 2026,
  },
  autoRenew: true,
  priceMonthly: 14.99,
};

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  subscription: null,
  isAuthenticated: false,
  isLoading: false,
  biometricEnabled: false,

  login: async (email, password) => {
    set({ isLoading: true });
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    if (email && password) {
      set({
        user: mockUser,
        subscription: mockSubscription,
        isAuthenticated: true,
        isLoading: false,
      });
      return true;
    }
    set({ isLoading: false });
    return false;
  },

  signup: async (email, password, firstName, lastName) => {
    set({ isLoading: true });
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    const newUser: User = {
      ...mockUser,
      email,
      firstName,
      lastName,
      subscriptionTier: "free",
    };
    
    set({
      user: newUser,
      subscription: { ...mockSubscription, tier: "free", priceMonthly: 0 },
      isAuthenticated: true,
      isLoading: false,
    });
    return true;
  },

  logout: () => {
    set({
      user: null,
      subscription: null,
      isAuthenticated: false,
    });
  },

  setBiometricEnabled: (enabled) => {
    set({ biometricEnabled: enabled });
  },

  updateSubscription: (tier) => {
    set((state) => ({
      subscription: state.subscription
        ? {
            ...state.subscription,
            tier,
            priceMonthly: tier === "free" ? 0 : tier === "basic" ? 8.99 : tier === "premium" ? 14.99 : 19.99,
          }
        : null,
      user: state.user ? { ...state.user, subscriptionTier: tier } : null,
    }));
  },
}));