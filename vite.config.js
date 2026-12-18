import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import sharp from "sharp";

// Only recompress the decorative cover in production. Keep scans and screenshots intact.
export default defineConfig({
  plugins: [
    vue(),
    {
      name: "monitoring-cover",
      enforce: "pre",
      apply: "build",
      async load(id) {
        if (!id.endsWith("/monitoring_ksda/title_picture.webp")) return;
        const source = await sharp(id)
          .resize({ width: 1100, withoutEnlargement: true })
          .webp({ quality: 82 })
          .toBuffer();
        const ref = this.emitFile({
          type: "asset",
          name: "monitoring-cover.webp",
          source,
        });
        return "export default import.meta.ROLLUP_FILE_URL_" + ref;
      },
    },
  ],
  base: "/portfolio-page/",
});
