import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["tests/**/*.test.ts", "eslint-rules/**/*.test.js", ".claude/hooks/**/*.test.mjs"],
    // A missing or changed snapshot fails: only a hand-typed update writes one.
    update: "none",
  },
});
