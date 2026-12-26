import { docs } from "@/lib/docs";
import { siteUrl } from "@/lib/seo";

export const dynamic = "force-static";

export function GET() {
  const lines = [
    "# Atom-lite",
    "",
    "> Local-first, model-agnostic coding agent for the terminal. One agent loop, twelve built-in tools, Code Mode, visible subagents, durable JSONL sessions, explicit safety boundaries. Requires Node.js 22.19 or newer. MIT licensed.",
    "",
    "Atom-lite runs against local or hosted providers through interchangeable adapters. No account or control plane is required; content-free usage telemetry is opt-out. The optional browser surface binds only to localhost by default.",
    "",
    "## Documentation",
    "",
    `- Homepage: ${siteUrl}/`,
    `- Documentation index: ${siteUrl}/docs`,
    ...docs.map((doc) => `- ${doc.title}: ${siteUrl}/docs/${doc.slug}`),
    `- Markdown version of any page: send Accept: text/markdown`,
    `- Sitemap: ${siteUrl}/sitemap.xml`,
    "",
    "## Source",
    "",
    "- Repository: https://github.com/beast-ofcourse/atom-lite",
    "- npm package: https://www.npmjs.com/package/atom-lite",
    "- License: MIT",
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
