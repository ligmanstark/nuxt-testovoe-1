export default {
  extends: ['stylelint-config-standard-scss'],
  ignoreFiles: ['node_modules/**', 'dist/**', '.nuxt/**'],
  rules: {
    'scss/at-extend-no-missing-placeholder': null,
    'selector-class-pattern': null,
    'no-descending-specificity': null,
    'declaration-empty-line-before': null,
  },
  overrides: [
    {
      files: ['**/*.vue'],
      customSyntax: 'postcss-html',
    },
  ],
};
