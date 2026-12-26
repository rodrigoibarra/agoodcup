/** @type {import('@commitlint/types').UserConfig} */
export default {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'scope-empty': [2, 'never'],
    'scope-enum': [
      2,
      'always',
      [
        // apps
        'site',
        'api',
        'log',
        'viz',
        'storybook',
        // packages
        'schemas',
        'api-client',
        'ui',
        'tokens',
        'eslint-config',
        'tsconfig',
        // everything else
        'repo',
        'deps',
      ],
    ],
  },
}
