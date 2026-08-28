module.exports = {
	arrowParens: "avoid",
	printWidth: 120,
	trailingComma: "es5",
	semi: true,
	tabWidth: 2,
	singleQuote: false,
	endOfLine: "lf",
	useTabs: true,

	plugins: ["@ianvs/prettier-plugin-sort-imports"],

	importOrder: [
		"<BUILTIN_MODULES>",
		"",
		"<THIRD_PARTY_MODULES>",
		"",
		"^@application/(.*)$",
		"^@controllers/(.*)$",
		"^@domain/(.*)$",
		"^@generated/(.*)$",
		"^@infrastructure/(.*)$",
		"^@middlewares/(.*)$",
		"^@presentation/(.*)$",
		"^@shared/(.*)$",
		"",
		"^[.]",
	],

	importOrderParserPlugins: ["typescript", "jsx", "decorators-legacy"],
	importOrderTypeScriptVersion: "6.0.0",
	importOrderCaseSensitive: false,
};
