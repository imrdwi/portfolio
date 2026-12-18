// Vitest for the unit tests: `npm test` runs every *.test.ts(x) next to its source once; `npx vitest` watches. The
// Playwright smoke suite in test/ (*.e2e.test.ts) needs a running server and has its own runner: `npm run test:e2e`.
import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    // "@/x" is ./x, as in tsconfig.json's paths.
    alias: [{ find: /^@\//, replacement: fileURLToPath(new URL("./", import.meta.url)) }],
  },
  test: {
    include: ["{app,components,data,lib}/**/*.test.{ts,tsx}"],
    restoreMocks: true,
  },
});
