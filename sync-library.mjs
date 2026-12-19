import { copyFile, mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const source = resolve(process.argv[2] ?? "../uwucorn");
const distDir = resolve(source, "dist");
const vendorAssets = new URL("./assets/vendor/", import.meta.url);
const vendorStatic = new URL("./static/vendor/", import.meta.url);

await rm(vendorAssets, { recursive: true, force: true });
await mkdir(vendorAssets, { recursive: true });
await mkdir(vendorStatic, { recursive: true });

await copyFile(
  resolve(source, "LICENSE"),
  new URL("uwucorn-LICENSE.txt", vendorStatic),
);

for (const file of await readdir(distDir)) {
  if (!file.endsWith(".js") || file === "uwucorn.global.js") continue;
  const bundle = await readFile(resolve(distDir, file), "utf8");
  await writeFile(
    new URL(file, vendorAssets),
    bundle.replace(/^\/\/# sourceMappingURL=.*\n?$/m, ""),
  );
}
