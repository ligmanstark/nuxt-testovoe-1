import withNuxt from "./.nuxt/eslint.config.mjs";

export default withNuxt(
	{
		rules: {
			"no-console": ["error", { allow: ["warn", "error"] }],
			"no-debugger": "error",
			"no-unused-vars": "off",
			"prefer-const": "warn",
			"no-var": "error",
			eqeqeq: ["warn", "smart"],
			"no-implicit-coercion": "warn",
			"no-param-reassign": "warn",
			"no-shadow": "off",
			"object-shorthand": "warn",
			"prefer-template": "warn",
			"no-nested-ternary": "warn",
			"max-depth": ["warn", 3],
		},
	},
	{
		files: ["**/*.ts", "**/*.tsx", "**/*.vue"],
		rules: {
			"@typescript-eslint/no-unused-vars": [
				"error",
				{
					argsIgnorePattern: "^_",
					varsIgnorePattern: "^_",
				},
			],
			"@typescript-eslint/no-explicit-any": "warn",
			"@typescript-eslint/no-shadow": "warn",
			"@typescript-eslint/naming-convention": [
				"warn",
				{
					selector: "default",
					format: ["camelCase"],
				},
				{
					selector: "variable",
					format: ["camelCase", "UPPER_CASE"],
				},
				{
					selector: "typeLike",
					format: ["PascalCase"],
				},
			],
			"@typescript-eslint/no-non-null-assertion": "warn",
			"@typescript-eslint/consistent-type-imports": [
				"warn",
				{
					prefer: "type-imports",
				},
			],
		},
	},
	{
		ignores: ["**/dist/**", "**/node_modules/**", "*.d.ts"],
	},
);
