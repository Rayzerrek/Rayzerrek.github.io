import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite-plus";

export default defineConfig({
  plugins: [tailwindcss()],
  server: {
    allowedHosts: true,
  },
  staged: {
    "*": "vp check --fix",
  },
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
    ignorePatterns: [".agents/**", "dist/**", "node_modules"],
  },
  lint: {
    categories: {
      correctness: "error",
    },
    plugins: ["react", "import"],
    rules: {
      "vite-plus/prefer-vite-plus-imports": "error",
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
      ".agents/**",
      "dist/**",
      "**/env.d.ts",
      "**/node_modules/**",
      "**/dist/**",
      "**/.vite/**",
      "**/.wrangler/**",
    ],
    jsPlugins: [{ name: "vite-plus", specifier: "vite-plus/oxlint-plugin" }],
    options: { typeAware: true, typeCheck: true },
  },
});
