// eslint.config.mjs
import { dirname } from 'path';
import { fileURLToPath } from 'url';
import { FlatCompat } from '@eslint/eslintrc';

import prettier from 'eslint-config-prettier';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  // Equivalente ao seu nextVitals + nextTs
  ...compat.extends('next/core-web-vitals', 'next/typescript'),

  // Regras “type-aware” só pra TS/TSX (igual ao seu bloco de files)
  {
    files: ['**/*.ts', '**/*.tsx'],
    languageOptions: {
      parserOptions: {
        project: './tsconfig.json',
        tsconfigRootDir: __dirname,
      },
    },
    rules: {
      '@typescript-eslint/no-misused-promises': 'warn',
      '@typescript-eslint/await-thenable': 'error',
    },
  },

  // Regras gerais (equivalente ao seu segundo bloco)
  {
    rules: {
      '@typescript-eslint/consistent-type-imports': [
        'error',
        { prefer: 'type-imports' },
      ],
      '@typescript-eslint/no-unused-vars': [
        'warn',
        {
          argsIgnorePattern: '^_',
          varsIgnorePattern: '^_',
        },
      ],
      '@typescript-eslint/no-explicit-any': 'warn',
      '@typescript-eslint/no-non-null-assertion': 'warn',
      '@next/next/no-html-link-for-pages': 'off',
      '@typescript-eslint/no-misused-promises': 'warn',
      '@typescript-eslint/await-thenable': 'error',

      'react/jsx-no-useless-fragment': 'warn',
      'react/self-closing-comp': 'error',
      'react-hooks/exhaustive-deps': 'warn',

      'no-console': ['warn', { allow: ['warn', 'error'] }],
      'no-debugger': 'error',
      'no-fallthrough': 'error',
      eqeqeq: ['error', 'always'],
    },
  },

  // Prettier no Flat Config: entra como “config object”
  prettier,

  // Ignores no padrão do Flat Config (Next 15 template)
  {
    ignores: [
      'node_modules/**',
      '.next/**',
      'out/**',
      'build/**',
      'coverage/**',

      'jest.setup.ts',
      'next.config.ts',
      'next-env.d.ts',

      '**/*.js',
      '**/*.cjs',
      '**/*.mjs',
      '**/*.d.ts',
      '**/*.spec.*',
      '**/*.test.*',
    ],
  },
];

export default eslintConfig;
