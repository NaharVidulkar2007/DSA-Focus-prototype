---
name: TanStack Router Vite SPA Setup
description: How to correctly set up TanStack Router file-based routing in a React+Vite SPA without TanStack Start.
---

## Rule
Use `@tanstack/router-plugin` (the official Vite plugin) for file-based routing. Never manually write `routeTree.gen.ts`.

## Why
`createFileRoute` registers routes in a global internal registry. If you also call `addChildren` manually in routeTree.gen.ts, the `__root__` route gets registered twice → "Invariant failed: Duplicate routes found with id: __root__".

## How to Apply
1. Install: `pnpm add -D @tanstack/router-plugin`
2. In `vite.config.ts`, add BEFORE the `react()` plugin:
   ```ts
   import { TanStackRouterVite } from "@tanstack/router-plugin/vite";
   // ...
   plugins: [
     TanStackRouterVite({ routesDirectory: "./src/routes", generatedRouteTree: "./src/routeTree.gen.ts" }),
     react(),
     // ...
   ]
   ```
3. Route files use `createFileRoute("/path")({ component: MyComponent })` exactly as normal.
4. The plugin regenerates `routeTree.gen.ts` on every Vite startup — do NOT edit it.
5. In `main.tsx`: `import { routeTree } from "./routeTree.gen"` and `createRouter({ routeTree })`.

## Layout routes with param children
Parent route (`/course`) uses `useParams({ strict: false })` to read child params from URL.
Child route (`/course/$lectureId`) just exports `component: () => null`.
This avoids needing `<Outlet />` in the parent while still nesting URLs correctly.
