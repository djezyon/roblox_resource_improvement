import path from "node:path";
import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const root = path.dirname(fileURLToPath(import.meta.url));
const packageRoot = path.resolve(root, "..");

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@mocks": path.resolve(packageRoot, "mocks"),
    },
  },
  server: {
    fs: {
      allow: [packageRoot],
    },
  },
});
