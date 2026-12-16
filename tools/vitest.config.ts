// Runs our own frontend unit tests against Mealie's source code in sut/mealie.
import path from "node:path";
import { fileURLToPath } from "node:url";
import vue from "@vitejs/plugin-vue";
import AutoImport from "unplugin-auto-import/vite";
import { defineConfig } from "vitest/config";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const frontend = path.join(root, "sut/mealie/frontend");
const app = path.join(frontend, "app");

export default defineConfig({
  root,
  logLevel: "error",
  plugins: [
    vue(),
    // Mealie's code uses functions such as ref() without importing them.
    AutoImport({ imports: ["vue", "@vueuse/core", "vue-i18n"], dts: false }),
  ],
  resolve: {
    alias: {
      "~~": frontend,
      "@@": frontend,
      "~": app,
      "@": app,
    },
  },
  test: {
    include: ["src/*/*.test.ts"],
    environment: "jsdom",
    globals: true,
    // Mealie's own setup file loads its English texts.
    setupFiles: [path.join(root, "tools/vitest.setup.ts"), path.join(app, "tests/setup.ts")],
    server: { deps: { inline: ["vuetify"] } },
    reporters: ["verbose", "junit"],
    outputFile: { junit: "test-results/unit-frontend.xml" },
    coverage: {
      provider: "v8",
      // The Mealie files that contain our eight frontend units.
      include: [
        "lib/validators/inputs.ts",
        "lib/validators/password.ts",
        "lib/validators/url.ts",
        "composables/use-passwords.ts",
        "composables/use-mealplan-rules.ts",
        "composables/recipes/use-parse-ingredients-dialog.ts",
        "composables/shopping-list-page/use-add-to-shopping-list-dialog.ts",
        "components/Domain/Recipe/RecipePage/RecipePageParts/RecipePageInfoEditor.vue",
      ].map(file => `sut/mealie/frontend/app/${file}`),
      reportsDirectory: "test-results/unit-frontend-coverage",
      reporter: ["text", "html"],
    },
  },
});
