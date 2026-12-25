// Build a portable file with no CDN or server dependencies.
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { join } from "node:path";
const read = (path) => readFile(path, "utf8");
const files = ["spoolwing.html", "game.css", "game.js"];
let [page, styles, code] = await Promise.all(files.map(read));
const notices = await Promise.all(
  ["three", "lucide", "nunito"].map(
    async (name) => name + "\n" + (await read("licences/" + name + ".txt")),
  ),
);
// Inline resources need no preload hints or duplicate data URLs.
page = page
  .replace(/<a id="home-shire".*?<\/a>/, "")
  .replace(/<link rel="preload".*?\/>/g, "")
  .replace(
    '<link rel="stylesheet" href="game.css?v=shire1" />',
    () => "<style>" + styles + "</style>",
  )
  .replace(
    '<script defer src="game.js?v=beacon2"></script>',
    () => "<script>" + code.replace(/<\/script/gi, "<\\/script") + "</script>",
  );
for (const asset of new Set(page.match(/art\/[a-z0-9]+\.(?:webp|woff2)/g))) {
  const data = (await readFile(asset)).toString("base64");
  page = page.replaceAll(
    asset,
    "data:" +
      (asset.endsWith(".webp") ? "image/webp" : "font/woff2") +
      ";base64," +
      data,
  );
}
page = page.replace(
  "</body>",
  () =>
    '<template id="licences">' +
    notices.join("\n\n").replaceAll("&", "&amp;").replaceAll("<", "&lt;") +
    "</template></body>",
);
const dir = process.argv[2] || "dist";
await mkdir(dir, { recursive: true });
await writeFile(join(dir, "Spoolwing.html"), page);
