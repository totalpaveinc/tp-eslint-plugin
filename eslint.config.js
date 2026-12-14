import recommended from './dist/configs/recommended.js';

export default [
    ...recommended,
    {
        languageOptions: {
            parserOptions: {
                project: "./tsconfig.json",
                tsconfigRootDir: import.meta.dirname
            }
        }
    }
];
