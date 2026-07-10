// Build wrapper that wires up TanStack Start (SSR), React, Tailwind, tsc paths,
// env injection and the @ path alias. Do NOT add those plugins manually or the
// app will break with duplicate plugins.
// We override the deploy target to Netlify (nitro preset) so `vite build`
// emits a Netlify serverless function + static assets instead of Cloudflare.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
  nitro: {
    preset: "netlify",
  },
});
