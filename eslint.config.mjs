import { defineConfig, globalIgnores } from 'eslint/config'
import nextVitals from 'eslint-config-next/core-web-vitals'

export default defineConfig([
  ...nextVitals,
  {
    rules: {
      // Editorial copy intentionally contains natural apostrophes and quotes.
      'react/no-unescaped-entities': 'off',
      // Supabase browser clients are stable for the lifetime of these pages.
      'react-hooks/exhaustive-deps': 'off',
      // These React Compiler advisory rules are not runtime correctness errors.
      'react-hooks/set-state-in-effect': 'off',
      'react-hooks/static-components': 'off',
      'react-hooks/preserve-manual-memoization': 'off',
      '@next/next/no-img-element': 'off',
    },
  },
  globalIgnores(['.next/**', 'node_modules/**', 'public/**']),
])
