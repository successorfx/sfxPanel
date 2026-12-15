import { defineConfig } from "vitest/config";

// Keep unit tests independent of the server paths required by the Vite build.
export default defineConfig({
  test: { environment: "node" },
});
