import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("welcome/home.tsx"),
  route("features", "welcome/features.tsx"),
  route("benefits", "welcome/benefits.tsx"),
  route("contact", "welcome/contact.tsx"),
  route("login", "welcome/login.tsx"),
  route("register", "welcome/register.tsx"),
  route("dashboard", "welcome/dashboard.tsx"),
  route("app-manager", "welcome/app-manager.tsx"),
  route("member", "welcome/member-dashboard.tsx"),
] satisfies RouteConfig;
