module.exports = {
  ...require('@ankr.com/eslint-config'),
  parserOptions: {
    root: true,
    tsconfigRootDir: __dirname,
    createDefaultProgram: true,
    project: ['./tsconfig.json'],
  },
  rules: {
    ...require('@ankr.com/eslint-config').rules,
    '@typescript-eslint/explicit-function-return-type': 'off',
    '@typescript-eslint/explicit-module-boundary-types': 'error',
    'no-unused-vars': 'error',
    'react/jsx-newline': [
      'error',
      {
        prevent: false,
      },
    ],
    'react/jsx-sort-props': [
      'error',
      {
        callbacksLast: true,
        shorthandFirst: true,
        ignoreCase: true,
        reservedFirst: true,
      },
    ],
  },
};
