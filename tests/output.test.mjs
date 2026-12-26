import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { docs } from "../lib/docs.ts";

const read = (path) => readFileSync(path, "utf8");

test("build output exists for every route", () => {
  const expected = [
    ".next/server/app/index.html",
    ".next/server/app/docs.html",
    ".next/server/app/_not-found.html",
    ...docs.map((doc) => `.next/server/app/docs/${doc.slug}.html`),
  ];
  for (const path of expected) {
    assert.ok(existsSync(path), `missing build output: ${path}`);
  }
});

test("homepage carries the product pitch, install action, and real proof", () => {
  const html = read(".next/server/app/index.html");
  for (const needle of [
    "atom-lite",
    "Local-first, model-agnostic coding agent for the terminal",
    "npm install -g atom-lite",
    "npx atom-lite",
    "Atom-lite-tui.png",
    "Dark-theme-card.png",
    "Light-theme-card.png",
    "demo-session.mp4",
    "Twelve tools",
  ]) {
    assert.ok(html.includes(needle), `homepage missing: ${needle}`);
  }

  const home = read("components/Home.tsx");
  assert.ok(
    home.includes("Atom-lite-tui.png"),
    "hero missing the real TUI capture",
  );
  const sections = read("components/HomeSections.tsx");
  for (const asset of [
    "Dark-theme-card.png",
    "Light-theme-card.png",
    "demo-session.mp4",
    "demo-session-poster.jpg",
  ]) {
    assert.ok(sections.includes(asset), `source missing real asset: ${asset}`);
  }
});

test("homepage presents the current feature list", () => {
  const html = read(".next/server/app/index.html");
  for (const phrase of [
    "Not a fork of Pi.",
    "Pi extensions, plus Lua.",
    "Code Mode for MCP.",
    "Code Mode for built-ins.",
    "Every built-in tool is a switch.",
    "Rough prompt? Shift+Tab.",
    "Side question? /btw.",
    "Subagents in plain sight.",
    "Content-free usage telemetry is opt-out",
  ]) {
    assert.ok(html.includes(phrase), `homepage missing feature: ${phrase}`);
  }
});

test("header Docs link points to the site docs, not GitHub", () => {
  const source = read("components/SiteHeader.tsx");
  assert.ok(source.includes('href="/docs"'), "header Docs link must be internal");
  assert.ok(
    !source.includes("github.com/beast-ofcourse/atom-lite/tree/master/docs"),
    "header Docs link must not point at repository docs",
  );
  const html = read(".next/server/app/index.html");
  assert.match(html, /href="\/docs"/);
});

test("no invented domain leaks into the built site", () => {
  for (const path of [
    ".next/server/app/index.html",
    ".next/server/app/docs.html",
    "app/sitemap.ts",
    "app/robots.ts",
    "app/layout.tsx",
  ]) {
    assert.ok(!read(path).includes("atom-lite.dev"), `${path}: invented domain`);
  }
});

test("sitemap and robots use the configurable canonical origin", () => {
  const sitemap = read("app/sitemap.ts");
  const robots = read("app/robots.ts");
  for (const source of [sitemap, robots]) {
    assert.match(source, /NEXT_PUBLIC_SITE_URL/);
    assert.match(source, /localhost:3000/);
  }
  assert.match(sitemap, /sitemap/);
  assert.doesNotMatch(sitemap, /atom-lite\.dev/);
});

test("npm download count is live, cached, and never hardcoded", () => {
  const home = read("components/Home.tsx");
  assert.ok(!/\b[0-9],[0-9]{3}\b/.test(home), "homepage must not hardcode a download count");
  const component = read("components/NpmDownloads.tsx");
  assert.ok(component.includes('fetch("/api/npm-downloads"'));
  assert.ok(component.includes("Intl.NumberFormat"));
  const route = read("app/api/npm-downloads/route.ts");
  assert.ok(route.includes("api.npmjs.org/downloads/point"));
  assert.ok(route.includes("atom-lite"));
  assert.ok(route.includes("revalidate"));
  const html = read(".next/server/app/index.html");
  const header = html.match(/<header[^>]*class="topbar[^"]*"[\s\S]*?<\/header>/)?.[0] ?? "";
  assert.ok(header.includes("npm total downloads"), "npm count must sit in the top bar");
  assert.ok(header.includes("NpmDownloads") || header.includes("npm-stat"));
});

test("documentation routes render their own headings", () => {
  for (const doc of docs) {
    const html = read(`.next/server/app/docs/${doc.slug}.html`);
    assert.ok(
      html.includes(doc.title.replace(/&/g, "&amp;")),
      `${doc.slug}: missing title`,
    );
    assert.ok(html.includes(doc.intro.slice(0, 40)), `${doc.slug}: missing intro`);
  }
});
