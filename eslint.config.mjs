import js from '@eslint/js';
import globals from 'globals';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTypescript from 'eslint-config-next/typescript';

const config = [
  { ignores: ['dist/**', '.next/**', '.generated/**', 'public/**', 'assets/**', 'node_modules/**', '*.min.js', 'next-env.d.ts'] },
  js.configs.recommended,
  { files: ['**/*.mjs'], languageOptions: { globals: globals.node }, rules: {
    'no-unused-vars': ['error', { varsIgnorePattern: '^_', argsIgnorePattern: '^_', caughtErrorsIgnorePattern: '^_' }],
    'no-control-regex': 'off',
  } },
  { files: ['*.js'], languageOptions: { globals: globals.browser } },
  ...nextVitals,
  ...nextTypescript,
  { files: ['**/*.mjs'], rules: {'@typescript-eslint/no-unused-vars':'off'} },
  { files: ['components/ContentTree.tsx','app/**/layout.tsx','app/not-found.tsx','app/global-not-found.tsx'], rules: { '@next/next/no-img-element': 'off', '@next/next/no-css-tags': 'off', '@next/next/no-page-custom-font': 'off' } },
  // Document navigation initializes the retained enquiry/navigation controllers.
  { files: ['app/not-found.tsx','components/QuoteBuilder.tsx'], rules: {'@next/next/no-html-link-for-pages':'off'} },
];
export default config;
