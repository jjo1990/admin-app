import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { UserDTO } from "../api/auth.service";

interface AuthState {
  token: string | null;
  user: UserDTO | null;
  isAuthenticated: boolean;

  login: (token: string, user: UserDTO) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      user: null,
      isAuthenticated: false, // se deriva pero lo guardamos para facilidad

      login: (token, user) =>
        set({
          token,
          user,
          isAuthenticated: true,
        }),

      logout: () =>
        set({
          token: null,
          user: null,
          isAuthenticated: false,
        }),
    }),
    { name: "admin-auth" }
  )
);
