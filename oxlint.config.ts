import { defineConfig } from "oxlint";

export default defineConfig({
  plugins: ["typescript", "unicorn", "oxc", "import", "node", "promise"],
  options: {
    typeAware: true,
    typeCheck: true,
    reportUnusedDisableDirectives: "warn"
  },
  categories: {
    correctness: "error",
    suspicious: "error",
    perf: "warn"
  },
  rules: {
    "eslint/no-await-in-loop": "allow"
  },
  ignorePatterns: ["node_modules", "dist", "out"]
});