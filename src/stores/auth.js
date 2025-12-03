// stores/auth.js
import { fetchCurrentUser, loginUser, LogOut } from "@/api/auth";
import { defineStore } from "pinia";

export const useAuthStore = defineStore("auth", {
  state: () => ({
    user: null, // chỉ lưu thông tin user
  }),

  getters: {
    isLoggedIn: (state) => !!state.user,
  },

  actions: {
    // Login
    async login(email, password) {
      try {
        await loginUser({ identifier: email, password });
        await this.fetchUser();
      } catch (err) {
        console.error("Login failed:", err);
        throw err;
      }
    },

    // Lấy thông tin user hiện tại
    async fetchUser() {
      try {
        const res = await fetchCurrentUser();
        this.user = res?.data?.user || null;

        if (!this.user) {
          throw new Error("No user found");
        }
      } catch (err) {
        console.error("Fetch user failed:", err);
        this.user = null;
        throw err;
      }
    },

    // Logout
    async logout() {
      try {
        await LogOut();
      } catch (err) {
        console.error("Logout failed:", err);
      } finally {
        this.user = null;
      }
    },

    updateUser(updatedFields) {
      if (!this.user) return;
      this.user = { ...this.user, ...updatedFields };
    },
  },
});
