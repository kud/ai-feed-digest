import { defineConfig, globalIgnores } from "eslint/config"
import nextVitals from "eslint-config-next/core-web-vitals"

export default defineConfig([
  ...nextVitals,
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
  {
    // Saved preferences are read from localStorage after the first render, on purpose.
    rules: { "react-hooks/set-state-in-effect": "warn" },
  },
])
