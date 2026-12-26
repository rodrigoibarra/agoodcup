/** @type {import('stylelint').Config} */
export default {
  extends: ['stylelint-config-standard', 'stylelint-config-recess-order'],
  rules: {
    'color-no-hex': true,
    'declaration-no-important': true,
    'selector-max-id': 0,
    // Strict kebab-case, plus Utopia's small steps such as --step--1
    'custom-property-pattern': '^([a-z][a-z0-9]*(-[a-z0-9]+)*|step--[0-9]+)$',

    // Blank lines are formatting, so they are not linted
    'at-rule-empty-line-before': null,
    'comment-empty-line-before': null,
    'custom-property-empty-line-before': null,
    'declaration-empty-line-before': null,
    'rule-empty-line-before': null,
  },
  overrides: [
    {
      // The only place where hex colors are allowed
      files: ['packages/tokens/**/*.css'],
      rules: { 'color-no-hex': null },
    },
  ],
}
