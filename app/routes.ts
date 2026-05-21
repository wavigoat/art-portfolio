// app/routes.ts
import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("coding", "routes/coding.tsx"),
  route("art", "routes/art.tsx"),
] satisfies RouteConfig;