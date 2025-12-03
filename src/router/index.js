import { useAuthStore } from "@/stores/auth";
import HomePage from "@/views/HomePage.vue";
import LoginPage from "@/views/LoginPage.vue";
import RegisterPage from "@/views/RegisterPage.vue";
import { createRouter, createWebHistory } from "vue-router";
import AdminPage from "../views/AdminPage.vue";

const routes = [
  {
    path: "/",
    name: "home",
    component: HomePage,
    meta: { layout: "default", requiresAuth: true },
  },
  {
    path: "/admin",
    name: "admin",
    component: AdminPage,
    meta: { layout: "default", requiresAuth: true, role: "admin" },
  },
  {
    path: "/login",
    name: "login",
    component: LoginPage,
    meta: { layout: "empty" },
  },
  {
    path: "/register",
    name: "register",
    component: RegisterPage,
    meta: { layout: "empty" },
  },
  {
    path: "/:pathMatch(.*)*",
    redirect: { name: "home" },
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach(async (to, from, next) => {
  const auth = useAuthStore();

  // Nếu route yêu cầu đăng nhập
  if (to.meta.requiresAuth) {
    try {
      // Nếu chưa có user trong store → gọi API để check cookie
      if (!auth.user) {
        await auth.fetchUser(); // gọi /auth/me
      }

      // Nếu route có meta role yêu cầu
      if (to.meta.role && auth.user.role !== to.meta.role) {
        // Không đủ quyền, redirect về home
        return next({ name: "home" });
      }

      return next();
    } catch (err) {
      // Cookie hết hạn hoặc không hợp lệ
      await auth.logout();
      return next({ name: "login" });
    }
  }

  // Nếu đã login rồi thì không cho vào login/register nữa
  if ((to.name === "login" || to.name === "register") && auth.user) {
    return next({ name: "home" });
  }

  next();
});

export default router;
