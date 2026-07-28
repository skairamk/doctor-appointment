module.exports = {
  root: true,
  env: { browser: true, es2020: true },
  extends: [
    'eslint:recommended',
    'plugin:react/recommended',
    'plugin:react/jsx-runtime',
    'plugin:react-hooks/recommended',
  ],
  ignorePatterns: ['dist', '.eslintrc.cjs'],
  parserOptions: { ecmaVersion: 'latest', sourceType: 'module' },
  settings: { react: { version: '18.3' } },
  plugins: ['react-refresh'],
  rules: {
    'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],
  },
  overrides: [
    {
      files: ['server/**/*.js'],
      env: { node: true, browser: false },
      rules: {
        // Express error-handling middleware requires the 4-arg (err, req,
        // res, next) signature even when `next` is unused in the body.
        'no-unused-vars': ['error', { args: 'none' }],
      },
    },
  ],
}
