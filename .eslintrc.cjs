module.exports = {
    root: true,
    env: {
      browser: true,
      es2022: true,
      jest: true,
      node: true
    },
    extends: [
      'eslint:recommended',
      'plugin:react/recommended',
      'plugin:react-hooks/recommended'
    ],
    parserOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      ecmaFeatures: {
        jsx: true
      }
    },
    settings: {
      react: {
        version: 'detect'
      }
    },
    rules: {
      'react/react-in-jsx-scope': 'off',
      'react/prop-types': 'off',
      'no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
      'eqeqeq': ['error', 'always'],
      'semi': ['error', 'always'],
      'quotes': ['error', 'single']
    },
    overrides: [
      {
        files: ['cypress/**/*.js'],
        globals: {
          cy: 'readonly',
          describe: 'readonly',
          it: 'readonly',
          beforeEach: 'readonly'
        }
      }
    ]
  };