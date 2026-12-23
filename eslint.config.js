import globals from 'globals';
import pluginls from '@eslint/js';
import pluginReact from 'eslint-plugin-react';
import pluginCypress from 'eslint-plugin-cypress';
import daStyle from 'eslint-config-dicodingacademy';

export default [
  { ignores: ['dist/**'] },
  {
    files: ['cypress/**/*.{js,jsx}', '**/*.cy.{js,jsx}'],
    ...pluginCypress.configs.recommended,
  },
  { languageOptions: { globals: { ...globals.browser, ...globals.node } } },
  { settings: { react: { version: 'detect' } } },
  pluginls.configs.recommended,
  pluginReact.configs.flat.recommended,
  pluginReact.configs.flat['jsx-runtime'],
  daStyle,
];