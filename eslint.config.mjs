import js from '@eslint/js';
import globals from 'globals';

export default [
  { ignores: ['dist/**', 'assets/**', 'node_modules/**', '*.min.js'] },
  js.configs.recommended,
  { files: ['**/*.mjs'], languageOptions: { globals: globals.node }, rules: {
    'no-unused-vars': ['error', { varsIgnorePattern: '^_', argsIgnorePattern: '^_', caughtErrorsIgnorePattern: '^_' }],
    'no-control-regex': 'off',
  } },
  { files: ['*.js'], languageOptions: { globals: globals.browser } },
];
