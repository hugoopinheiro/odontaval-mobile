import { create } from "zustand";
import * as SecureStore from "expo-secure-store";
import { User, UserRoleName } from "@/types";

interface AuthStore {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;

  setAuth: (user: User, token: string) => Promise<void>;
  logout: () => Promise<void>;
  hydrate: () => Promise<void>;
  // Check role by name string — roles are now objects {id, name}
  hasRole: (role: UserRoleName) => boolean;
}

export const useAuthStore = create<AuthStore>((set, get) => ({
  user: null,
  token: null,
  isAuthenticated: false,
  isLoading: true,

  setAuth: async (user, token) => {
    await SecureStore.setItemAsync("odontaval_token", token);
    await SecureStore.setItemAsync("odontaval_user", JSON.stringify(user));
    set({ user, token, isAuthenticated: true });
  },

  logout: async () => {
    await SecureStore.deleteItemAsync("odontaval_token");
    await SecureStore.deleteItemAsync("odontaval_user");
    set({ user: null, token: null, isAuthenticated: false });
  },

  hydrate: async () => {
    try {
      const token = await SecureStore.getItemAsync("odontaval_token");
      const userRaw = await SecureStore.getItemAsync("odontaval_user");
      if (token && userRaw) {
        const user: User = JSON.parse(userRaw);
        set({ user, token, isAuthenticated: true });
      }
    } catch {
      // invalid stored data, ignore
    } finally {
      set({ isLoading: false });
    }
  },

  // roles is now [{id, name}] — check by name
  hasRole: (role) => {
    const { user } = get();
    return user?.roles.some((r) => r.name === role) ?? false;
  },
}));
