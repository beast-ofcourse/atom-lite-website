import type { NextRequest } from "next/server";
import { docs, docGroups, getDoc } from "@/lib/docs";
import { productVersion, siteDescription, siteUrl } from "@/lib/seo";

function headers(status = 200) {
  return {
    status,
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      Vary: "Accept",
      "Cache-Control": "public, max-age=3600",
    },
  };
}

function docMarkdown(slug: string) {
  const doc = getDoc(slug);
  if (!doc) return null;
  const parts = [`# ${doc.title}`, "", doc.intro, ""];
  for (const section of doc.sections) {
    parts.push(`## ${section.heading}`, "");
    for (const paragraph of section.body ?? []) parts.push(paragraph, "");
    for (const item of section.list ?? []) parts.push(`- ${item}`);
    if (section.list?.length) parts.push("");
    if (section.code) parts.push("```sh", section.code, "```", "");
  }
  parts.push(
    `Source: https://github.com/beast-ofcourse/atom-lite/blob/master/${doc.source}`,
    "",
    `All docs: ${siteUrl}/docs`,
    "",
  );
  return parts.join("\n");
}

export function GET(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  const path = (
    pathname.startsWith("/api/markdown")
      ? (request.nextUrl.searchParams.get("path") ?? "/")
      : pathname
  ).replace(/\/+$/, "") || "/";

  if (path === "/") {
    return new Response(
      [
        "# Atom-lite",
        "",
        siteDescription,
        "",
        "## Install",
        "",
        "```sh",
        "npm install -g atom-lite",
        'npx atom-lite "fix the failing test"',
        "```",
        "",
        "## What it does",
        "",
        "- One agent loop, twelve built-in tools, a conflict-aware scheduler",
        "- Code Mode for MCP and built-in tools, and visible subagents",
        "- Durable JSONL sessions that can be resumed and searched",
        "- Pi-compatible extensions plus Lua extensions, MCP servers, and skills",
        "- Local or hosted providers: OpenAI-compatible, Ollama, Gemini",
        "- No account or control plane required; content-free usage telemetry is opt-out",
        "",
        `Documentation: ${siteUrl}/docs`,
        `Agent instructions: ${siteUrl}/llms.txt`,
        "",
      ].join("\n"),
      headers(),
    );
  }

  if (path === "/docs") {
    const parts = ["# Atom-lite Documentation", "", `Current release: ${productVersion}. ${docs.length} published pages.`, ""];
    for (const group of docGroups) {
      parts.push(`## ${group.title}`, "");
      for (const doc of group.docs) {
        parts.push(`- [${doc.title}](${siteUrl}/docs/${doc.slug})`);
      }
      parts.push("");
    }
    return new Response(parts.join("\n"), headers());
  }

  if (path.startsWith("/docs/")) {
    const markdown = docMarkdown(path.slice("/docs/".length));
    if (markdown) return new Response(markdown, headers());
  }

  return new Response(
    [
      "# 404 — Page not found",
      "",
      "The page you requested is not part of the Atom-lite site. Check the URL, or start from the documentation index below.",
      "",
      `Documentation: ${siteUrl}/docs`,
      `Sitemap: ${siteUrl}/sitemap.xml`,
      `Agent instructions: ${siteUrl}/llms.txt`,
      "",
    ].join("\n"),
    headers(404),
  );
}
