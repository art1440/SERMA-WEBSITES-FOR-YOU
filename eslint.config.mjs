import tseslint from "typescript-eslint";

export default tseslint.config(
  {
    ignores: [".next/**", "out/**", "node_modules/**", "public/**", "next-env.d.ts"],
  },
  ...tseslint.configs.recommended,
  {
    rules: {
      // Existing code uses intentional unused catch bindings and short names.
      "@typescript-eslint/no-unused-vars": ["error", { argsIgnorePattern: "^_", varsIgnorePattern: "^_", caughtErrorsIgnorePattern: "^_" }],
    },
  },
);
