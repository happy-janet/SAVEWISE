import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("welcome/home.tsx"),
  route("features", "welcome/features.tsx"),
  route("benefits", "welcome/benefits.tsx"),
  route("contact", "welcome/contact.tsx"),
  route("login", "welcome/login.tsx"),
  route("register", "welcome/register.tsx"),
] satisfies RouteConfig;
