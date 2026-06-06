import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { URL, fileURLToPath } from "node:url";
import { defineConfig } from "vite-plus";

// https://vite.dev/config/
export default defineConfig({
  fmt: {
    useTabs: false,
    tabWidth: 2,
    printWidth: 80,
    semi: true,
    singleQuote: false,
    trailingComma: "all",
    bracketSpacing: true,
    arrowParens: "always",
    endOfLine: "lf",
    sortImports: {
      order: "asc",
      ignoreCase: true,
      newlinesBetween: true,
      groups: [
        ["builtin", "external"],
        ["internal"],
        ["parent", "sibling", "index"],
        ["type"],
      ],
      internalPattern: ["~/**", "@/**"],
    },
    ignorePatterns: ["node_modules", ".agents/**"],
  },
  lint: {
    categories: {
      correctness: "error",
    },
    plugins: ["react", "import"],
    options: {
      typeAware: true,
      typeCheck: true,
    },
    rules: {
      "sort-imports": ["error", { ignoreDeclarationSort: true }],
      "import/namespace": "error",
      "typescript/no-explicit-any": "error",
      "no-unused-expressions": "off",
      "typescript/no-deprecated": "warn",
      "typescript/no-this-alias": "off",
      "react-hooks/exhaustive-deps": "warn",
      "typescript/no-non-null-assertion": "error",
      "typescript/no-non-null-asserted-nullish-coalescing": "error",
      "react/no-array-index-key": "error",
      "unicorn/no-array-for-each": "error",
      "no-unused-vars": [
        "error",
        {
          argsIgnorePattern: "^_",
          varsIgnorePattern: "^_",
          caughtErrorsIgnorePattern: "^_",
        },
      ],
    },
    ignorePatterns: [
      "**/env.d.ts",
      "**/node_modules/**",
      ".agents/**",
      "**/.agents/**",
      "**/dist/**",
      "**/.vite/**",
      "**/.wrangler/**",
    ],
  },
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  staged: {
    "*": "vp check --fix",
  },
  test: {
    exclude: ["**/node_modules/**", "**/dist/**", "**/.agents/**"],
    passWithNoTests: true,
  },
  plugins: [react(), tailwindcss()],
});
