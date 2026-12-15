
import globals from 'globals';
import eslintReact from '@eslint-react/eslint-plugin';
import promise from 'eslint-plugin-promise';
import totalpave from '../plugin.js';

export default [
    // Registers the `@eslint-react` plugin, the `react-x` settings (React version auto-detection)
    // and the recommended React rule set. Rule overrides follow in the config below.
    eslintReact.configs.recommended,
    {
        plugins: {
            totalpave,
            promise
        },
        languageOptions: {
            sourceType: "module",
            parserOptions: {
                jsx: true
            },
            globals: {
                ...globals.browser,
                ...globals.node,
                ...globals.jest,
                GeoJSON: 'readonly'
            }
        },
        files: ['**/*.{js,mjs,cjs,jsx,ts,tsx,mts,cts}'],
        rules: {
            "no-useless-assignment": "off", // Produces too many false positives
            "no-console": ["warn", {
                allow: ["info", "warn", "error"]
            }],
            "eol-last": ["error", "always"],
            "array-bracket-spacing": "off",
            "array-element-newline": "off",
            "comma-dangle": ["error", "never"],
            "comma-spacing": ["error", {
                "before": false,
                "after": true
            }],
            "func-call-spacing": ["error", "never"],
            "no-extra-boolean-cast": "off",
            "no-fallthrough": "off",
            "indent": [
                "error",
                4,
                {
                    "SwitchCase": 1,
                    "ignoreComments": true,
                    "ignoredNodes": [
                        "TemplateLiteral *"
                    ]
                }
            ],
            "no-var": "error",
            "no-explicit-any": "off",
            "no-empty-function": "off",
            "eqeqeq": "error",
            "keyword-spacing": ["error", {
                "before": true,
                "after": true,
                "overrides": {
                    // Super conflicts with some typescript stuff
                    "super": {
                        "after": false,
                        "before": false
                    }
                }
            }],
            "brace-style": ["error", "stroustrup", {
                "allowSingleLine": true
            }],
            "@typescript-eslint/no-duplicate-enum-values": "off",

            // Will complain on self existence checked function calls, e.g: x && x();
            "no-unused-expressions": "off",
            "no-unused-vars": "off",
            "@typescript-eslint/no-unused-vars": [
                "warn",
                {
                    "args": "none",
                    "caughtErrors": "none"
                }
            ],

            // https://github.com/typescript-eslint/typescript-eslint/blob/v1.12.0/packages/eslint-plugin/docs/rules/camelcase.md#options
            "camelcase": "off",

            // typescript-eslint has a version of this that works, eslint's verison will error on generics and such.
            "no-use-before-define": "off",

            "prefer-const": "off",
            "prefer-spread": "off",
            "no-async-promise-executor": "off",
            "no-trailing-spaces": ['error', {
                "skipBlankLines": true,
                "ignoreComments": true
            }],
            "no-template-curly-in-string": "error",

            // Promise Rules
            // See https://www.npmjs.com/package/eslint-plugin-promise

            // Requires returning inside each .then
            "promise/always-return": "off",
            // Enforces promises to be caught if not returned.
            "promise/catch-or-return": "warn",  // TODO: Switch to "error"
            
            // React Rules
            // See https://eslint-react.xyz/docs/rules

            // Replacements for eslint-plugin-react's `react/no-deprecated`, which was a warning.
            // These are errors in the @eslint-react recommended preset, kept as warnings here.
            "@eslint-react/no-component-will-mount": "warn",
            "@eslint-react/no-component-will-receive-props": "warn",
            "@eslint-react/no-component-will-update": "warn",
            "@eslint-react/dom-no-find-dom-node": "warn",
            "@eslint-react/dom-no-render": "warn",
            "@eslint-react/dom-no-hydrate": "warn",
            // Deprecated APIs that `react/no-deprecated` flagged but @eslint-react has no rule for.
            "no-restricted-imports": ["warn", {
                "paths": [
                    {
                        "name": "react-dom",
                        "importNames": ["unmountComponentAtNode"],
                        "message": "unmountComponentAtNode is deprecated since React 18 and removed in React 19. Use root.unmount() instead."
                    },
                    {
                        "name": "react-dom/server",
                        "importNames": ["renderToNodeStream"],
                        "message": "renderToNodeStream is deprecated since React 18 and removed in React 19. Use renderToPipeableStream instead."
                    }
                ]
            }],
            "no-restricted-properties": ["warn",
                {
                    "object": "ReactDOM",
                    "property": "unmountComponentAtNode",
                    "message": "unmountComponentAtNode is deprecated since React 18 and removed in React 19. Use root.unmount() instead."
                },
                {
                    "object": "ReactDOMServer",
                    "property": "renderToNodeStream",
                    "message": "renderToNodeStream is deprecated since React 18 and removed in React 19. Use renderToPipeableStream instead."
                }
            ],

            // Adjustments to the recommended preset, tuned against existing TotalPave React codebases.

            // Flags `<Stylesheet>.use()` (style-loader lazy styles) as a hook call, which is a false positive.
            // The rule has no option to exclude it, so it's a warning to keep real hook misuse visible without failing builds.
            "@eslint-react/rules-of-hooks": "warn",
            // Correctness issue (stale state with batched updates), but it's widespread in existing class components.
            "@eslint-react/no-access-state-in-setstate": "warn", // TODO: Switch to "error"
            // Class component members are routinely used through refs or by subclasses, which the rule can't see.
            "@eslint-react/no-unused-class-component-members": "off",
            // `$` before an expression is often an intended currency sign, e.g. `${cost} USD`.
            "@eslint-react/jsx-no-leaked-dollar": "off",

            // Not in the recommended preset. Opening links with target="_blank" without rel="noreferrer"
            // exposes window.opener to the linked page (reverse tabnabbing).
            "@eslint-react/dom-no-unsafe-target-blank": "warn",


            "totalpave/no-date": "error",
            "totalpave/no-js-imports": "warn"
        }
    },
    {
        files: ['**/*.ts', '**/*.tsx'],
        rules: {
            "@typescript-eslint/no-empty-function": "off",
            "@typescript-eslint/no-empty-object-type": [
                "error",
                {
                    "allowInterfaces": "always"
                }
            ],
            "@typescript-eslint/no-unused-expressions": "off",
            "@typescript-eslint/no-unused-vars": [
                "warn",
                {
                    "args": "none",
                    "caughtErrors": "none"
                }
            ],
            '@typescript-eslint/await-thenable': 'error',
            "@typescript-eslint/no-inferrable-types": "off",
            "@typescript-eslint/no-angle-bracket-type-assertion": "off",
            "@typescript-eslint/no-explicit-any": "off",
            "@typescript-eslint/no-this-alias": "off",
            "@typescript-eslint/explicit-member-accessibility": "off",
            "@typescript-eslint/triple-slash-reference": "off",
            "@typescript-eslint/prefer-interface": "off",
            "@typescript-eslint/consistent-type-definitions": "off",
            "@typescript-eslint/no-floating-promises": "warn",
            "@typescript-eslint/array-type": ['warn', {
                default: 'array'
            }],
            "@typescript-eslint/consistent-type-assertions": [
                'error',
                {
                    assertionStyle: 'as' // For consistency as angle-bracket conflicts with JSX
                }
            ],
            "@typescript-eslint/explicit-function-return-type": "warn", // Expect this to be an error in a later major release

            '@typescript-eslint/naming-convention': [
                'error',
                {
                    "selector": "variableLike",
                    "format": ["camelCase"]
                },
                {
                    "selector": "memberLike",
                    "modifiers": ["private"],
                    "format": ["camelCase"],
                    "prefix": [
                        '$'
                    ]
                },
                {
                    "selector": "memberLike",
                    "modifiers": ["protected"],
                    "format": ["camelCase"],
                    "leadingUnderscore": "require"
                },
                {
                    "selector": "typeParameter",
                    "format": ["PascalCase"],
                    "prefix": ["T"]
                },
                {
                    "selector": "interface",
                    "format": ["PascalCase"],
                    "prefix": ["I"],
                    "filter": {
                        "regex": "^Window$", // Allow Window interface to be used, which is needed to extend the Window object.
                        "match": false
                    }
                },
                {
                    "selector": "variable",
                    "modifiers": ["const"],
                    "format": ["UPPER_CASE"]
                }
            ]
        }
    }
];
