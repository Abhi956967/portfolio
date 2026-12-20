import nextVitals from 'eslint-config-next/core-web-vitals'
import nextTs from 'eslint-config-next/typescript'

import type { Linter } from 'eslint'

const config: Linter.Config[] = [
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_', caughtErrorsIgnorePattern: '^_' },
      ],
    },
  },
  // Folder boundaries (docs/tech.md, "Import rules"): the public site may read Studio data only
  // through `@payload-config` and the generated types; Studio never imports the public site.
  {
    files: ['src/site/**'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: ['@/studio/*', '!@/studio/payload-types'],
              message: 'site/ may use only @payload-config and @/studio/payload-types from Studio.',
            },
          ],
        },
      ],
    },
  },
  {
    files: ['src/studio/**'],
    rules: {
      'no-restricted-imports': [
        'error',
        { patterns: [{ group: ['@/site/*'], message: 'studio/ never imports the public site.' }] },
      ],
    },
  },
  {
    ignores: [
      '.next/',
      'design/',
      'docs/',
      'src/studio/payload-types.ts',
      'src/studio/migrations/',
      'src/app/(payload)/',
      'playwright-report/',
      'test-results/',
    ],
  },
]

export default config
