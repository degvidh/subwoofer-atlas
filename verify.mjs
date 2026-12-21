import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { Box3, Vector3 } from "three";
import fs from "node:fs";
import { items } from "./data.mjs";
for (let folder of ["open", "glb"])
  for (let [name, id, w, h, d] of items) {
    let b = fs.readFileSync(folder + "/" + id + ".glb");
    let { scene } = await new GLTFLoader().parseAsync(
      b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength),
      "",
    );
    let size = new Box3()
      .setFromObject(scene)
      .getSize(new Vector3())
      .multiplyScalar(1000)
      .toArray()
      .map(Math.round);
    let n = 0;
    scene.traverse((o) => {
      if (o.name.startsWith("Woofer_") || o.name.startsWith("Drivers")) n++;
    });
    if (
      n !== +(name.match(/(\d)×/)?.[1] || 1) ||
      (folder === "glb" && String(size) !== String([w, h, d]))
    )
      throw Error([id, size, n].join(" "));
  }
console.log(items.length * 2, "files checked");
