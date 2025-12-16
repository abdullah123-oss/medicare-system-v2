import { create } from "zustand";

export const useAuthStore = create((set) => ({
  user: null,
  token: localStorage.getItem("authToken") || null,
  setToken: (token) => {
    localStorage.setItem("authToken", token);
    set({ token });
  },
  logout: () => {
    localStorage.removeItem("authToken");
    set({ user: null, token: null });
  },
  setUser: (user) => set({ user }),
}));
