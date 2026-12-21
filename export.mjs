for (const dir of ["glb", "open"]) fs.mkdirSync(dir, { recursive: true });
import { cabinet } from "./models.mjs";
import { items } from "./data.mjs";
import { GLTFExporter } from "three/addons/exporters/GLTFExporter.js";
import fs from "node:fs";
global.FileReader = class {
  async readAsArrayBuffer(b) {
    this.result = await b.arrayBuffer();
    this.onloadend();
  }
};
for (let i = 0; i < items.length; i++) {
  let g = cabinet(i);
  g.children[0].children.forEach((o, k) => {
    if (o.name === "Lid") o.name = "Removable_outer_panel";
    if (o.name === "Drivers") o.name = "Woofer_" + k;
  });
  fs.writeFileSync(
    "glb/" + items[i][1] + ".glb",
    Buffer.from(await new GLTFExporter().parseAsync(g, { binary: true })),
  );
}
for (let i = 0; i < items.length; i++) {
  let g = cabinet(i);
  for (let o of g.children[0].children)
    if (["Lid", "Brace"].includes(o.name)) o.visible = false;
  fs.writeFileSync(
    "open/" + items[i][1] + ".glb",
    Buffer.from(await new GLTFExporter().parseAsync(g, { binary: true })),
  );
}
fs.writeFileSync("index.json", JSON.stringify(items));
