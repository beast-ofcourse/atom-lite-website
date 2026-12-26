import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const home = readFileSync(".next/server/app/index.html", "utf8");
const docs = readFileSync(".next/server/app/docs.html", "utf8");

test("pages declare language and a skip link", () => {
  assert.match(home, /<html[^>]*lang="en"/);
  assert.match(home, /class="skip-link"/);
  assert.match(home, /href="#main"/);
  assert.match(docs, /<html[^>]*lang="en"/);
});

test("every image in the rendered home page has alt text", () => {
  const images = [...home.matchAll(/<img\b[^>]*>/g)].map((match) => match[0]);
  assert.ok(images.length >= 3, "expected the TUI capture and the two browser captures");
  for (const image of images) {
    assert.match(image, /alt="[^"]+"/, `image without alt: ${image.slice(0, 120)}`);
  }
});

test("the hero terminal is the real TUI capture with intrinsic size", () => {
  assert.match(home, /src="\/assets\/Atom-lite-tui\.png"/);
  assert.match(home, /class="tui-capture"[^>]*width="1490"[^>]*height="876"/);
  assert.match(home, /alt="Atom-lite terminal interface/);
});

test("the primary action is named for assistive technology", () => {
  assert.match(home, /id="install-label"/);
  assert.match(home, /aria-describedby="install-label"/);
  assert.match(home, /aria-live="polite"/);
});

test("media and reduced-motion handling are present", () => {
  assert.match(home, /preload="none"/);
  assert.match(home, /aria-label="Real Atom-lite terminal session recording"/);
  const css = readFileSync("app/globals.css", "utf8");
  assert.match(css, /prefers-reduced-motion: reduce/);
});
