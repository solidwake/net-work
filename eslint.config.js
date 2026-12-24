import js from '@eslint/js';
import globals from 'globals';

export default [
  js.configs.recommended,
  {
    files: ['src/ui/**'],
    languageOptions: { globals: globals.browser },
  },
  {
    files: ['tools/**', 'tests/**'],
    languageOptions: { globals: globals.node },
  },
];
