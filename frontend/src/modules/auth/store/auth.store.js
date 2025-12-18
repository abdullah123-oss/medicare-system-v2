import { create } from "zustand";
import API from "../api/auth.api";

export const useAuthStore = create((set) => ({
  user: null,
  token: localStorage.getItem("authToken"),
  hydrated: false,

  /* ---------- INIT ---------- */
  initializeAuth: async () => {
    const token = localStorage.getItem("authToken");
    if (!token) return set({ hydrated: true });

    try {
      const res = await API.get("/auth/me");
      set({ user: res.data, token, hydrated: true });
    } catch {
      localStorage.removeItem("authToken");
      set({ user: null, token: null, hydrated: true });
    }
  },

  /* ---------- SETTERS ---------- */
  setToken: (token) => {
    localStorage.setItem("authToken", token);
    set({ token });
  },

  setUser: (user) => set({ user }),

  setAuth: (token, user) => {
    localStorage.setItem("authToken", token);
    set({ token, user });
  },

  /* ---------- LOGOUT ---------- */
  logout: () => {
    localStorage.removeItem("authToken");
    set({ user: null, token: null, hydrated: true });
  },
}));
