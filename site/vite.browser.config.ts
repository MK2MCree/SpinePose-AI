import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";

// The same bundle is served by FastAPI and static/Worker deployments.
// Only this generated directory is replaced; legacy Web assets remain intact.
export default defineConfig({
  plugins: [react()],
  publicDir: false,
  base: "./",
  build: {
    outDir: fileURLToPath(new URL("../web/dashboard/", import.meta.url)),
    emptyOutDir: true,
    target: "es2022",
    lib: {
      entry: fileURLToPath(new URL("./browser/health-dashboard.tsx", import.meta.url)),
      formats: ["es"],
      fileName: () => "health-dashboard.js",
      cssFileName: "health-dashboard",
    },
    cssCodeSplit: false,
  },
  define: { "process.env.NODE_ENV": JSON.stringify("production") },
});
