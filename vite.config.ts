// @lovable.dev/vite-tanstack-config already includes the following â€” do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  plugins: [
    {
      name: "validate-supabase-config",
      apply: "build",
      configResolved(config) {
        const required = ["VITE_SUPABASE_URL", "VITE_SUPABASE_PUBLISHABLE_KEY"];
        const missing = required.filter((name) => !config.env[name]?.trim());
        if (missing.length) {
          throw new Error(
            `Missing ${missing.join(", ")}. Add your Supabase project URL and public publishable/anon key in Vercel > Settings > Environment Variables for this deployment environment, then redeploy. See .env.example.`,
          );
        }
        const url = new URL(config.env["VITE_SUPABASE_URL"]);
        if (!["https:", "http:"].includes(url.protocol)) {
          throw new Error("VITE_SUPABASE_URL must be an HTTP or HTTPS Supabase project URL.");
        }
        if (config.env["VITE_SUPABASE_PUBLISHABLE_KEY"].startsWith("sb_secret_")) {
          throw new Error("VITE_SUPABASE_PUBLISHABLE_KEY must be a public publishable/anon key, not a secret key.");
        }
      },
    },
  ],
  nitro: { preset: "vercel" },
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
});

