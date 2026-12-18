import vue from "eslint-plugin-vue";
import globals from "globals";
export default [
  { ignores: ["dist/**", "test-results/**", "playwright-report/**"] },
  ...vue.configs["flat/essential"],
  {
    files: ["**/*.js", "**/*.vue"],
    languageOptions: { globals: { ...globals.browser, ...globals.node } },
    rules: {
      "no-undef": "error",
      "no-unused-vars": "error",
      "no-unreachable": "error",
      "no-dupe-keys": "error",
      "no-constant-condition": "error",
      "vue/no-v-html": "error",
    },
  },
];
