import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import tsconfigPaths from "vite-tsconfig-paths";
import tailwindcss from "@tailwindcss/vite";
import { nitro } from "nitro/vite";

export default defineConfig({
  plugins: [
    // Note: `tanstackStart()` internally registers the TanStack Router Vite
    // plugin. Adding a separate `tanstackRouter()` instance here would cause
    // two router plugins to run, both injecting HMR `hot` declarations into
    // route files and producing a "Duplicate declaration 'hot'" error in dev.
    // See https://github.com/TanStack/router/issues/7174
    tanstackStart({
      server: { entry: "src/server.ts" },
    }),
    react(),
    tsconfigPaths(),
    tailwindcss(),
    nitro({
      preset: "vercel",
    }),
  ],
});
