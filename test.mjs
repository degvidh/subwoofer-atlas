import { chromium } from "playwright-core";
import { items } from "./data.mjs";
import assert from "node:assert/strict";
import fs from "node:fs";
const b = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH || "/usr/bin/chromium",
  args: ["--enable-unsafe-swiftshader", "--use-angle=swiftshader"],
});
try {
  const p = await b.newPage({ viewport: { width: 1170, height: 890 } });
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  await p.goto(new URL("index.html", import.meta.url).href);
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
  assert.deepEqual(errors, []);
  console.log("Viewer, filters, downloads and mobile layout passed");
} finally {
  await b.close();
}
