import { preview } from "vite";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const server = await preview({
  preview: { host: "127.0.0.1", port: 4178, strictPort: true },
});
try {
  const bin = fileURLToPath(
    new URL("../node_modules/lighthouse/cli/index.js", import.meta.url),
  );
  await promisify(execFile)(
    process.execPath,
    [
      bin,
      "http://127.0.0.1:4178/portfolio-page/",
      "--only-categories=performance,accessibility,best-practices,seo",
      "--chrome-flags=--headless --disable-dev-shm-usage",
      "--output=json",
      "--output-path=lighthouse-report.json",
      "--quiet",
    ],
    { timeout: 150000 },
  );
  const result = JSON.parse(await readFile("lighthouse-report.json", "utf8"));
  for (const item of Object.values(result.categories))
    console.log(item.title, Math.round(100 * item.score));
} finally {
  await server.close();
}
