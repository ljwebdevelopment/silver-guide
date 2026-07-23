"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

/**
 * Front-end auth scaffold only. There's no backend behind this yet — swap
 * in a real provider (NextAuth, Clerk, Supabase Auth, etc.) and replace
 * login()/register() with real API calls once one is chosen. Kept here so
 * every account page has a consistent signed-in/out state to build against.
 */
interface AuthState {
  isAuthenticated: boolean;
  name: string | null;
  email: string | null;
  login: (email: string, name?: string) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      isAuthenticated: false,
      name: null,
      email: null,
      login: (email, name) => set({ isAuthenticated: true, email, name: name ?? email.split("@")[0] }),
      logout: () => set({ isAuthenticated: false, name: null, email: null }),
    }),
    { name: "silverguide-auth" },
  ),
);
