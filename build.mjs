import { build } from "esbuild";
import fs from "node:fs";
const { outputFiles } = await build({
  entryPoints: ["app.js"],
  bundle: true,
  minify: true,
  write: false,
  legalComments: "inline",
});
const html = fs
  .readFileSync("template.html", "utf8")
  .replace(
    "<!-- APP -->",
    () => "<script>" + outputFiles[0].text + "</script>",
  );
fs.writeFileSync("index.html", html);
