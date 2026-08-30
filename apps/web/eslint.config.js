// @ts-check
import { baseConfig } from "@succor/config/eslint";

export default [
  ...baseConfig,
  {
    ignores: ["playwright-report/**", "test-results/**"],
  },
];
