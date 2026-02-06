import { create } from "zustand";
import { persist } from "zustand/middleware";

export type AuthUser = {
  id: number;
  username: string;
  firstName: string;
  lastName: string;
  email?: string;
  image?: string;
};

type AuthState = {
  accessToken: string | null;
  user: AuthUser | null;
  isAuthenticated: boolean;
  hasHydrated: boolean;
  setAuth: (accessToken: string, user: AuthUser) => void;
  setToken: (accessToken: string) => void;
  logout: () => void;
  setHasHydrated: (value: boolean) => void;
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      accessToken: null,
      user: null,
      isAuthenticated: false,
      hasHydrated: false,
      setAuth: (accessToken, user) =>
        set({
          accessToken,
          user,
          isAuthenticated: true
        }),
      setToken: (accessToken) =>
        set({
          accessToken,
          isAuthenticated: true
        }),
      logout: () =>
        set({
          accessToken: null,
          user: null,
          isAuthenticated: false
        }),
      setHasHydrated: (value) => set({ hasHydrated: value })
    }),
    {
      name: "dummyjson-auth",
      partialize: (state) => ({
        accessToken: state.accessToken,
        user: state.user
      }),
      onRehydrateStorage: () => (state, error) => {
        if (error || !state) {
          state?.setHasHydrated(true);
          return;
        }

        if (state.accessToken && state.user) {
          state.setToken(state.accessToken);
        }
        state.setHasHydrated(true);
      }
    }
  )
);
