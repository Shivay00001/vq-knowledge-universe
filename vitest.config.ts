import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

// Unit tests run on the real data files. No browser, no React.
export default defineConfig({
  resolve: {
    alias: { "@": fileURLToPath(new URL(".", import.meta.url)) },
  },
  test: {
    environment: "node",
    include: ["tests/unit/**/*.test.ts"],
    reporters: "verbose",
  },
});
