import { chromium } from "playwright-core";
import { items } from "./data.mjs";
import assert from "node:assert/strict";
import fs from "node:fs";
import { guides } from "./guides.mjs";
const base = process.env.ATLAS_URL || new URL("./", import.meta.url).href;
const b = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH || "/usr/bin/chromium",
  args: ["--enable-unsafe-swiftshader", "--use-angle=swiftshader"],
});
try {
  const p = await b.newPage({ viewport: { width: 1170, height: 890 } });
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  await p.goto(new URL("index.html", base).href);
  await p.waitForSelector("html.live", { state: "attached" });
  await p.waitForSelector("#gallery button:last-child", { timeout: 20000 });
  assert.equal(await p.locator("#gallery button").count(), items.length);
  if (process.env.SNAPSHOTS) {
    await p.locator("#gallery").screenshot({ path: "gallery.png" });
    await p.evaluate(() => window.scrollTo(0, 0));
    await p.screenshot({ path: "preview.png" });
  }
  await p.getByText("New 12", { exact: true }).click();
  assert.equal(await p.locator("#gallery button:visible").count(), 12);
  if (process.env.SNAPSHOTS)
    await p.locator("#gallery").screenshot({ path: "new.png" });
  await p.fill("#search", "ripole");
  await p.locator("#gallery button:visible").click();
  assert.equal(await p.locator("select").inputValue(), "26");
  await p.click("#pair");
  await p.locator("select").nth(1).selectOption("18");
  await p.click("#swap");
  await p.click("#cover");
  await p.click("#braces");
  for (const v of ["Top", "Side", "Front", "Drivers only", "3D"])
    await p.getByText(v, { exact: true }).click();
  const [download] = await Promise.all([
    p.waitForEvent("download"),
    p.locator(".save").first().click(),
  ]);
  assert.equal(
    fs
      .readFileSync(await download.path())
      .subarray(0, 4)
      .toString(),
    "glTF",
  );
  await p.setViewportSize({ width: 355, height: 760 });
  await p.click("#solo");
  await p.click("#pair");
  assert.equal(await p.evaluate(() => document.body.scrollWidth), 355);
  const plain = await b.newPage({
    javaScriptEnabled: false,
    viewport: { width: 360, height: 800 },
  });
  await plain.goto(new URL("index.html", base).href);
  assert.equal(await plain.locator("#gallery img[alt]:visible").count(), 30);
  assert.equal(await plain.locator("#gallery .fallback:visible").count(), 30);
  assert.equal(await plain.locator(".reading a").count(), guides.length);
  for (const guide of guides) {
    await p.goto(new URL(guide.slug + ".html", base).href);
    assert.equal(await p.title(), guide.title + " | Subwoofer Atlas");
    assert.equal(await p.evaluate(() => document.body.scrollWidth), 355);
    await p.click(".cta");
    await p.waitForSelector("#captions select");
    assert.deepEqual(
      await p
        .locator("select")
        .evaluateAll((list) => list.map((s) => Number(s.value))),
      guide.pair.map((id) => items.findIndex((row) => row[1] === id)),
    );
  }
  await p.goto(new URL("subwoofer-box-calculator.html", base).href);
  assert.match(await p.locator("#volume").innerText(), /120.00 L net/);
  assert.match(await p.locator("#result").innerText(), /Fc 47.4 Hz/);
  await p.selectOption("select", "25.4");
  assert.match(await p.locator("#volume").innerText(), /120.00 L net/);
  await p.locator("input").first().fill("0");
  assert.ok(await p.locator("#error").innerText());
  await p.click("button");
  assert.equal(await p.evaluate(() => document.body.scrollWidth), 355);
  assert.deepEqual(errors, []);
  console.log("Viewer, filters, downloads and mobile layout passed");
} finally {
  await b.close();
}
