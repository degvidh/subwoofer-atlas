import { GLTFExporter } from "three/addons/exporters/GLTFExporter.js";
import * as T from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { cabinet } from "./models.mjs";
import { items } from "./data.mjs";
const $ = (x) => document.querySelector(x),
  host = $("#stage"),
  scene = new T.Scene(),
  cam = new T.OrthographicCamera(-1, 1, 1, -1, 0.01, 50),
  r = new T.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
r.setClearColor(0xe9e9ef);
host.appendChild(r.domElement);
r.autoClear = false;
let selected = [1, 6],
  count = 2,
  view = 0,
  filter = 0;
const pair = new URLSearchParams(location.search)
  .get("compare")
  ?.split(",")
  .map((id) => items.findIndex((row) => row[1] === id));
if (pair?.length === 2 && pair.every((i) => i >= 0) && pair[0] !== pair[1])
  selected = pair;
const ctrl = new OrbitControls(cam, r.domElement);
ctrl.enablePan = false;
ctrl.minZoom = 0.55;
ctrl.maxZoom = 5;
const models = items.map((item, i) => {
  let g = cabinet(i);
  g.position.y = -item[3] / 2000;
  g.traverse((o) => {
    if (o.isMesh && ["Panel", "Baffle"].includes(o.name)) {
      let line = new T.LineSegments(
        new T.EdgesGeometry(o.geometry, 35),
        new T.LineBasicMaterial({
          color: 0x88839c,
          transparent: true,
          opacity: 0.6,
        }),
      );
      o.add(line);
    }
  });
  return g;
});
scene.add(new T.HemisphereLight(0xfffaff, 0xb9b6ce, 1.6));
for (let [x, y, z, p] of [
  [3, 5, 4, 2],
  [-4, 2, 1, 1.25],
  [0, 1, -3, 0.65],
]) {
  let l = new T.DirectionalLight(0xffffff, p);
  l.position.set(x, y, z);
  scene.add(l);
}
function layers(g, thumb = false) {
  g.children[0].children.forEach((o) => {
    o.visible =
      view === 4
        ? ["Drivers", "Baffle", "Radiator"].includes(o.name)
        : ({
            Lid: !thumb && $("#cover").checked,
            Brace: !thumb && $("#braces").checked,
            Radiator: thumb || $("#driver").checked,
            Drivers: thumb || $("#driver").checked,
            Hatch: $("#hatch").checked,
          }[o.name] ?? true);
  });
}
function extent(i) {
  let [, , x, y, z] = items[i];
  let v = new T.Vector3(x, y, z).multiplyScalar(0.0005);
  let mat = cam.matrixWorld.elements;
  return [0, 4].map(
    (k) =>
      Math.abs(mat[k]) * v.x +
      Math.abs(mat[k + 1]) * v.y +
      Math.abs(mat[k + 2]) * v.z,
  );
}
function paint(i, x, w, h, a) {
  let g = models[i];
  scene.add(g);
  cam.left = (-a * w) / h;
  cam.right = -cam.left;
  cam.top = a;
  cam.bottom = -a;
  cam.updateProjectionMatrix();
  r.setViewport(x, 0, w, h);
  r.setScissor(x, 0, w, h);
  r.setScissorTest(true);
  r.clear();
  r.render(scene, cam);
  scene.remove(g);
}
function draw() {
  let w = host.clientWidth / count,
    h = host.clientHeight;
  cam.updateMatrixWorld();
  let sizes = selected.slice(0, count).map((i) => {
    let [x, y] = extent(i);
    return Math.max((x * h) / w, y) * 1.13;
  });
  sizes.forEach((a, j) =>
    paint(
      selected[j],
      j * w,
      w,
      h,
      $("#scale").checked ? Math.max(...sizes) : a,
    ),
  );
}
function pose() {
  let side = selected.slice(0, count).some((i) => i >= 8);
  cam.position.set(
    ...[
      side ? [5, 2.7, 3.6] : [2.65, 4.85, 4.1],
      [0, 0, 5],
      [0, 5, 0.001],
      [5, 0, 0],
      side ? [4, 2.4, 4] : [5, 1.35, 1.35],
    ][view],
  );
  cam.zoom = 1;
  ctrl.update();
  draw();
}
function state(el, b) {
  el.setAttribute("aria-pressed", String(b));
}
async function saveModel(i, btn) {
  btn.disabled = true;
  try {
    const g = cabinet(i);
    layers(g);
    const file = await new GLTFExporter().parseAsync(g, { binary: true });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(
      new Blob([file], { type: "model/gltf-binary" }),
    );
    link.download = items[i][1] + "-visible.glb";
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 10000);
  } finally {
    btn.disabled = false;
  }
}
function refresh(reset = true) {
  host.classList.toggle("pair", count === 2);
  $("#captions").replaceChildren();
  $(".info").replaceChildren();
  selected.slice(0, count).forEach((i, k) => {
    const [name, id, w, h, d, use, note] = items[i];
    let div = document.createElement("div");
    let sel = document.createElement("select");
    sel.ariaLabel = k ? "Right cabinet" : "Left cabinet";
    items.forEach(([n], j) => sel.add(new Option(n, j, false, j === i)));
    sel.onchange = () => {
      let n = +sel.value;
      if (n === selected[1 - k]) selected[1 - k] = i;
      selected[k] = n;
      refresh();
    };
    div.appendChild(sel);
    div.insertAdjacentHTML(
      "beforeend",
      "<div class=dim>" +
        (i > 9 ? "Example · " : "") +
        [w, h, d].map((n) => n / 10).join(" × ") +
        " cm</div>",
    );
    $("#captions").appendChild(div);
    $(".info").insertAdjacentHTML(
      "beforeend",
      "<article><span class=tag>" +
        name +
        " / " +
        (i < 7 ? "Plan study" : "Concept") +
        "</span><h3>" +
        use +
        "</h3><p>" +
        note +
        "</p></article>",
    );
    let save = document.createElement("button");
    save.textContent = "Save visible model · GLB";
    save.className = "save";
    save.onclick = () => saveModel(i, save);
    $(".info").lastElementChild.appendChild(save);
    layers(models[i]);
  });
  state($("#solo"), count === 1);
  state($("#pair"), count === 2);
  $("#swap").hidden = count === 1;
  $("#scale").parentElement.hidden = count === 1;
  $("#hatchLabel").hidden = !selected.slice(0, count).includes(6);
  for (let id of ["cover", "braces", "driver", "hatch"])
    $("#" + id).disabled = view === 4;
  Array.from($("#views").children).forEach((b, j) => state(b, j === view));
  Array.from($("#gallery").children).forEach((b, j) =>
    state(b, selected.slice(0, count).includes(j)),
  );
  r.setSize(host.clientWidth, host.clientHeight);
  reset ? pose() : draw();
}
$("#browse").onclick = () => $("#collection").scrollIntoView();
$("#solo").onclick = () => {
  count = 1;
  refresh();
};
$("#pair").onclick = () => {
  count = 2;
  refresh();
};
$("#swap").onclick = () => {
  selected.reverse();
  refresh(false);
};
Array.from($("#views").children).forEach(
  (b, j) =>
    (b.onclick = () => {
      view = j;
      refresh();
    }),
);
document
  .querySelectorAll("input")
  .forEach((b) => (b.onchange = () => refresh(false)));
const groups = [
  [],
  [0, 1, 2, 3, 4, 5, 6, 7],
  [8, 9, 12, 13, 16, 24],
  [11, 18, 21, 28],
  [10, 19, 20, 22, 27, 29],
  [14, 15, 23],
  [25, 26],
  [17],
  items.map((_, i) => i).slice(18),
];
function filters() {
  let q = $("#search").value.trim().toLowerCase().replaceAll("x", "×");
  let visible = 0;
  Array.from($("#filters").children).forEach((b, j) => {
    state(b, j === filter);
    b.onclick = () => {
      filter = j;
      filters();
    };
  });
  Array.from($("#gallery").children).forEach((b, j) => {
    const [name, id, , , , use, note] = items[j];
    b.hidden =
      (filter !== 0 && !groups[filter].includes(j)) ||
      ![name, id, use, note]
        .join(" ")
        .toLowerCase()
        .replaceAll("x", "×")
        .includes(q);
    if (!b.hidden) visible++;
  });
  $("#collection").textContent =
    visible === items.length
      ? "All " + visible + " designs"
      : visible + " design" + (visible === 1 ? "" : "s");
  $("#empty").hidden = visible > 0;
}
$("#search").oninput = filters;
r.setSize(540, 344);
items.forEach(([n, id, w, h, d, use], i) => {
  const b = $("#gallery").children[i];
  if (location.protocol === "file:") {
    const img = b.querySelector("img");
    // Preserve standalone use if the HTML is copied without the images directory.
    const fallback = () => {
      const oldPosition = cam.position.clone(),
        oldZoom = cam.zoom,
        oldView = view;
      view = 0;
      cam.zoom = 1;
      cam.position.set(...(i >= 8 ? [5, 2.5, 3.5] : [3.5, 4.9, 4]));
      cam.lookAt(0, 0, 0);
      cam.updateMatrixWorld();
      const [x, y] = extent(i);
      layers(models[i], true);
      r.setSize(540, 344);
      paint(i, 0, 540, 344, Math.max((x * 344) / 540, y) * 1.09);
      img.src = r.domElement.toDataURL("image/jpeg", 0.91);
      cam.position.copy(oldPosition);
      cam.zoom = oldZoom;
      view = oldView;
      ctrl.update();
      refresh(false);
    };
    if (img.complete && !img.naturalWidth) queueMicrotask(fallback);
    else img.addEventListener("error", fallback, { once: true });
  }
  b.onclick = () => {
    selected = [i, selected[0] === i ? selected[1] : selected[0]];
    count = 1;
    view = 0;
    $("#cover").checked = false;
    $("#driver").checked = true;
    refresh();
    window.scrollTo(0, 0);
  };
});
document.documentElement.classList.add("live");
r.setPixelRatio(Math.min(devicePixelRatio, 2));
ctrl.addEventListener("change", draw);
new ResizeObserver(() => refresh(false)).observe(host);
filters();
refresh();
