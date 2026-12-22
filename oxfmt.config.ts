import { defineConfig } from "oxfmt";

export default defineConfig({
  printWidth: 100,
  tabWidth: 2,
  useTabs: false,
  bracketSpacing: true,
  semi: true,
  singleQuote: false,
  trailingComma: "none",
  endOfLine: "lf",
  ignorePatterns: ["node_modules", "dist", "out", ".vscode"],
  overrides: [
    {
      files: [
        "data_loadouts/**/*.json",
        "all_classnames_2024-02-28/**/*.json",
        "archive_loadouts/**/*.json"
      ],
      options: {
        printWidth: 1
      }
    }
  ]
});