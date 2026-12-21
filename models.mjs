import { items } from "./data.mjs";
import * as T from "three";
export function cabinet(i) {
  const [label, id, W0, H0, D] = items[i],
    c = i < 6,
    upright = i >= 8,
    W = upright ? H0 : W0,
    H = upright ? W0 : H0,
    g = new T.Group(),
    root = new T.Group();
  root.add(g);
  g.position.set(-W / 2, 0, -D / 2);
  function mat(color, metalness = 0) {
    return new T.MeshStandardMaterial({
      color,
      metalness,
      roughness: 0.64,
      side: T.DoubleSide,
    });
  }
  let shell = mat(0x252432),
    purple = mat(0x6337a8),
    rib = mat(0xa076ef),
    dark = mat(0x12111b),
    steel = mat(0x616370, 0.6),
    cone = mat(0x393747),
    gold = mat(0xfeb754);
  function mesh(geo, m, x, y, z, name = "Panel", parent = g) {
    let a = new T.Mesh(geo, m);
    parent.add(a);
    a.position.set(x, y, z);
    a.name = name;
    return a;
  }
  function box(x, y, z, w, h, d, m = shell, n) {
    return mesh(
      new T.BoxGeometry(w, h, d),
      m,
      x + w / 2,
      y + h / 2,
      z + d / 2,
      n,
    );
  }
  function plate(x, y, z, w, h, holes, m, axis = "", n = "Brace") {
    let s = new T.Shape();
    s.moveTo(0, 0);
    s.lineTo(w, 0);
    s.lineTo(w, h);
    s.lineTo(0, h);
    s.closePath();
    for (let [a, b, r] of holes) {
      let p = new T.Path();
      p.absarc(a, b, r, 0, Math.PI * 2, true);
      s.holes.push(p);
    }
    let t = mesh(
      new T.ExtrudeGeometry(s, {
        depth: 18,
        bevelEnabled: false,
        curveSegments: 22,
      }),
      m,
      x,
      y,
      z,
      n,
    );
    if (axis === "x") t.rotation.y = -Math.PI / 2;
    if (axis === "y") t.rotation.x = Math.PI / 2;
    return t;
  }
  const extra = [];
  const openRear = ["DO", "PR", "RIP", "HFRAME"].includes(id);
  const depth = id === "DOWN" ? W - 108 : W;
  box(0, 0, 0, depth, 18, D);
  box(0, H - 18, 0, depth, 18, D, shell, "Lid");
  if (!openRear) box(0, 18, 0, depth, H - 36, 18);
  for (let x of [0, W - 18])
    box(x, 18, openRear ? 0 : 18, 18, H - 36, D - (openRear ? 0 : 18));
  let wall = (x, z, w, d, m = purple) => box(x, 18, z, w, H - 36, d, m);
  let speaker = new T.Group();
  speaker.name = "Drivers";
  g.add(speaker);
  speaker.position.set(c ? 214 : 613, H / 2, c ? 460 : 463);
  let mounts = [],
    scale = 1;
  if (c) {
    let [inch, r, centers, rows] = [
      [12, 143, [185, 511], [165]],
      [18, 212, [244], [287]],
      [15, 177, [200, 602], [287]],
      [21, 247.5, [295], [287]],
      [12, 137.5, [185, 521], [162, 486]],
      [24, 285.5, [338.5], [324]],
    ][i];
    scale = inch / 18;
    let holes = [];
    for (let z of centers)
      for (let y of rows) {
        holes.push([z, y, r]);
        mounts.push([214, y + 18, z + 214]);
      }
    wall(196, 196, 418, 18);
    wall(18, 998, 178, 18, shell);
    wall(596, 998, 196, 18, shell);
    wall(596, 214, 18, 606);
    plate(214, 18, 214, 802, H - 36, holes, purple, "x", "Baffle");
    for (let y of H === 366 ? [192] : [H / 3 + 9, (H * 2) / 3 + 9]) {
      plate(
        18,
        y,
        18,
        774,
        178,
        Array.from({ length: 5 }, (_, j) => [87 + j * 150, 89, 63]),
        rib,
        "y",
      );
      for (let x of [18, 614])
        plate(
          x,
          y,
          196,
          178,
          802,
          Array.from({ length: 5 }, (_, j) => [89, 81 + j * 160, 64]),
          rib,
          "y",
        );
    }
    for (let top of [false, true]) {
      let f = H === 366 ? 140 : 175;
      let r = plate(
        596,
        top ? H - 18 - f : 18 + f,
        214,
        606,
        f * 1.414,
        [100, 303, 506].map((x) => [x, f * 0.707, f * 0.46]),
        rib,
      );
      r.rotation.order = "YXZ";
      r.rotation.y = -Math.PI / 2;
      r.rotation.x = top ? Math.PI / 4 : (Math.PI * 3) / 4;
    }
  } else if (i === 6) {
    wall(196, 196, 808, 18);
    wall(196, 214, 18, 178);
    wall(595, 744, 18, 18, shell);
    plate(613, 18, 214, 530, 564, [[265, 282, 212]], purple, "x", "Baffle");
    speaker.position.z = 479;
    wall(613, 744, 569, 18, shell).name = "Hatch";
    box(18, 291, 18, 1164, 18, 178, rib, "Brace");
    box(1004, 291, 196, 178, 18, 530, rib, "Brace");
    for (let y of [18, 546])
      for (let x of [180, 394, 886, 963])
        box(
          x,
          y,
          x === 180 ? 392 : 214,
          18,
          36,
          x === 180 ? 345 : 500,
          rib,
          "Brace",
        );
    for (let y of [192, 390]) box(18, y, 392, 577, 18, 178, rib, "Brace");
    for (let x of [18, 575]) wall(x, 744, 20, 18, shell);
  } else {
    const panel = (x, z, w, d = 18) => wall(x, z, w, d);
    function slant(x, z, a, b) {
      let t = box(0, 18, 0, Math.hypot(a - x, b - z), H - 36, 18, purple);
      t.position.set((a + x) / 2, H / 2, (z + b) / 2);
      t.rotation.y = -Math.atan2(b - z, a - x);
    }
    function face(x, z, width, center, reverse = false) {
      plate(
        x,
        18,
        z,
        width,
        H - 36,
        [[center - x, H / 2 - 18, 210]],
        purple,
        "",
        "Baffle",
      );
      speaker.rotation.y = reverse ? -Math.PI / 2 : Math.PI / 2;
      speaker.position.set(center, H / 2, z + (reverse ? 18 : 0));
    }
    function long(x, z, len, center, rev = false) {
      plate(
        x + 18,
        18,
        z,
        len,
        H - 36,
        [[center - z, H / 2 - 18, 210]],
        purple,
        "x",
        "Baffle",
      );
      speaker.position.set(x + (rev ? 0 : 18), H / 2, center);
      speaker.rotation.y = rev ? Math.PI : 0;
    }
    switch (id) {
      case "PR": {
        face(18, D - 18, W - 36, W / 2);
        plate(
          18,
          18,
          0,
          W - 36,
          H - 36,
          [[W / 2 - 18, H / 2 - 18, 221]],
          purple,
          "",
          "Baffle",
        );
        let pr = new T.Group();
        pr.name = "Radiator";
        g.add(pr);
        pr.position.set(W / 2, H / 2, 16);
        let disk = mesh(
          new T.CylinderGeometry(216, 216, 18, 72),
          rib,
          0,
          0,
          0,
          "Passive diaphragm",
          pr,
        );
        disk.rotation.x = Math.PI / 2;
        mesh(
          new T.TorusGeometry(212, 16, 12, 72),
          dark,
          0,
          0,
          0,
          "Suspension",
          pr,
        );
        let mass = mesh(
          new T.CylinderGeometry(75, 75, 34, 48),
          steel,
          0,
          0,
          23,
          "Tuning mass",
          pr,
        );
        mass.rotation.x = Math.PI / 2;
        break;
      }
      case "DO":
        face(18, D - 18, W - 36, W / 2);
        plate(
          18,
          18,
          0,
          W - 36,
          H - 36,
          [[W / 2 - 18, H / 2 - 18, 210]],
          purple,
          "",
          "Baffle",
        );
        extra.push([W / 2, H / 2, 18, -Math.PI / 2]);
        break;
      case "ISO":
        face(18, 394, W - 36, W / 2);
        plate(
          18,
          18,
          440,
          W - 36,
          H - 36,
          [[W / 2 - 18, H / 2 - 18, 210]],
          purple,
          "",
          "Baffle",
        );
        extra.push([W / 2, H / 2, 458, -Math.PI / 2]);
        break;
      case "DREF":
      case "DSEA": {
        const slot = id === "DREF" ? 140 : 0;
        plate(
          18,
          18,
          D - 18,
          W - 36 - slot,
          H - 36,
          [
            [250, H / 2 - 18, 210],
            [764, H / 2 - 18, 210],
          ],
          purple,
          "",
          "Baffle",
        );
        speaker.position.set(268, H / 2, D - 18);
        speaker.rotation.y = Math.PI / 2;
        extra.push([782, H / 2, D - 18, Math.PI / 2]);
        if (slot) panel(W - 36 - slot, D - 340, 18, 322);
        else panel(516, 18, 18, D - 36);
        break;
      }
      case "SLOT":
      case "RIP": {
        const a = W / 2 - 85,
          b = W / 2 + 67;
        long(a, 18, D - 18, D / 2, false);
        speaker.rotation.y = Math.PI;
        speaker.position.x = a;
        plate(
          b + 18,
          18,
          18,
          D - 18,
          H - 36,
          [[D / 2 - 18, H / 2 - 18, 210]],
          purple,
          "x",
          "Baffle",
        );
        extra.push([b + 18, H / 2, D / 2, 0]);
        panel(18, D - 18, a - 18);
        panel(b + 18, D - 18, W - b - 36);
        if (id === "RIP") panel(a, 0, b + 18 - a);
        break;
      }
      case "SER":
        long(W / 2 - 9, 136, D - 154, 441, true);
        panel(W / 2 - 9, 18, 18, 24);
        panel(W / 2 - 170, 136, 170);
        panel(18, D - 18, W - 139);
        panel(W - 139, D - 280, 18, 262);
        break;
      case "STRAIGHT":
        face(173, 253, 534, W / 2);
        panel(173, 18, 18, 235);
        panel(689, 18, 18, 235);
        slant(182, 270, 18, D - 5);
        slant(698, 270, W - 18, D - 5);
        break;
      case "HFRAME":
        face(18, D / 2 - 9, W - 36, W / 2);
        break;
      case "DOWN":
        long(W - 126, 18, D - 36, D / 2, true);
        panel(18, D - 18, W - 144);
        for (let y of [18, H - 63])
          for (let z of [18, D - 63]) box(W - 108, y, z, 90, 45, 45, rib);
        break;
      case "ROUND":
        plate(
          18,
          18,
          D - 18,
          W - 36,
          H - 36,
          [
            [277, H / 2 - 18, 210],
            [638, 134, 79],
            [638, H - 170, 79],
          ],
          purple,
          "",
          "Baffle",
        );
        speaker.position.set(295, H / 2, D - 18);
        speaker.rotation.y = Math.PI / 2;
        for (let y of [152, H - 152]) {
          let tube = mesh(
            new T.CylinderGeometry(79, 79, 350, 56, 1, true),
            dark,
            656,
            y,
            D - 175,
          );
          tube.rotation.x = Math.PI / 2;
          mesh(new T.TorusGeometry(79, 6, 10, 48), rib, 656, y, D - 6);
        }
        break;

      case "C2E":
        face(355, 376, 490, 600, true);
        for (let m of [false, true]) {
          let bar = (x, z, w, d) => panel(m ? W - x - w : x, z, w, d);
          bar(180, 18, 18, 536);
          bar(337, 196, 18, 520);
          bar(18, 897, 180, 18);
          bar(198, 536, 80, 18);
          for (let y of [190, 392])
            box(m ? W - 180 : 18, y, 18, 162, 18, 879, rib, "Brace");
        }
        break;
      case "SEA":
        face(18, D - 18, W - 36, W / 2);
        break;
      case "BR":
        face(18, D - 18, W - 156, 320);
        panel(W - 138, D - 295, 18, 277);
        break;
      case "BP4":
      case "BP6":
        long(W / 2 - 9, 18, D - 36, D / 2);
        panel(18, D - 18, W / 2 - 27 - (id === "BP6" ? 95 : 0));
        panel(W / 2 + 9, D - 18, W / 2 - 127);
        panel(W - 136, D - 207, 18, 189);
        if (id === "BP6") panel(W / 2 - 122, D - 365, 18, 347);
        break;
      case "TL":
        face(18, D - 18, W - 295, 305);
        panel(295, 18, 18, 302);
        panel(577, 258, 18, D - 258);
        panel(855, 18, 18, D - 232);
        panel(577, D - 18, W - 872);
        break;
      case "TH18":
      case "FT30": {
        let mid = Math.round(W * 0.56);
        long(mid, D - 520, 520, D - 270, true);
        panel(18, D - 18, mid - 18);
        panel(188, D - 527, mid - 178);
        slant(18, D - 312, mid - 295, D - 18);
        break;
      }
      case "FLH":
        face(18, 323, 526, 281);
        panel(526, 18, 18, 305);
        slant(18, 419, 543, 558);
        panel(18, D - 18, 525);
        panel(525, 558, 18, D - 558);
        slant(720, 18, W - 18, 375);
        break;
      case "SCOOP":
        face(18, D - 18, 527, 278);
        panel(527, 338, 18, D - 338);
        slant(18, 480, 349, 338);
        slant(535, 338, 783, 435);
        slant(793, 18, W - 18, 372);
        break;
      case "HYB":
        long(242, 18, D - 137, 278);
        panel(18, D - 18, 167);
        slant(242, D - 119, 185, D - 18);
        slant(434, 18, 602, 375);
        break;
    }
  }
  function ring(x, r1, r2, len, m, open = false) {
    let t = mesh(
      new T.CylinderGeometry(r2, r1, len, 72, 1, open),
      m,
      x,
      0,
      0,
      "Driver",
      speaker,
    );
    t.rotation.z = -Math.PI / 2;
  }
  ring(5, 232, 232, 10, dark, true);
  ring(6, 214, 232, 8, steel, true);
  ring(41, 211, 56, 73, cone, true);
  ring(87, 62, 62, 28, dark);
  ring(121, 110, 110, 28, steel);
  ring(154, 119, 119, 45, dark);
  ring(183, 106, 104, 14, steel);
  ring(191, 36, 36, 4, dark);
  for (let i = 0; i < 12; i++) {
    let a = (i * Math.PI) / 6,
      b = new T.Group();
    speaker.add(b);
    b.rotation.x = a;
    let t = mesh(new T.BoxGeometry(154, 13, 26), dark, 59, 164, 0, "Basket", b);
    t.rotation.z = -0.76;
    let bolt = mesh(
      new T.CylinderGeometry(5, 5, 8, 12),
      steel,
      13,
      223,
      0,
      "Bolt",
      b,
    );
    bolt.rotation.z = 1.57;
  }
  for (let s of [-1, 1])
    mesh(
      new T.BoxGeometry(18, 14, 16),
      s === 1 ? gold : steel,
      109,
      110,
      18 * s,
      "Terminal",
      speaker,
    );
  if (c) {
    speaker.scale.setScalar(scale);
    mounts.forEach((pos, k) => {
      let obj = k ? speaker.clone() : speaker;
      obj.position.set(...pos);
      if (k) g.add(obj);
    });
  }
  for (let [x, y, z, angle] of extra) {
    let obj = speaker.clone();
    obj.position.set(x, y, z);
    obj.rotation.y = angle;
    g.add(obj);
  }
  if (upright) {
    g.rotation.z = -Math.PI / 2;
    g.position.set(-H / 2, W, -D / 2);
  }
  root.scale.setScalar(0.001);
  root.name = label;
  return root;
}
