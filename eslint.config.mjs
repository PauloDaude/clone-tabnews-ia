import js from "@eslint/js";
import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import vitest from "@vitest/eslint-plugin";

const noMocks = "Testes são e2e, sem mocks (ver AGENTS.md).";

export default defineConfig([
  {
    files: ["**/*.{js,jsx,mjs,cjs}"],
    plugins: { js },
    extends: ["js/recommended"],
  },
  ...nextVitals,
  {
    files: ["tests/**"],
    extends: [vitest.configs.recommended],
    rules: {
      "vitest/no-restricted-vi-methods": [
        "error",
        {
          mock: noMocks,
          doMock: noMocks,
          importMock: noMocks,
          mockObject: noMocks,
          fn: noMocks,
          spyOn: noMocks,
          stubEnv: noMocks,
          stubGlobal: noMocks,
          useFakeTimers: noMocks,
          setSystemTime: noMocks,
        },
      ],
    },
  },
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
]);
