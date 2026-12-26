export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const siteName = "Atom-lite";
export const siteDescription =
  "A local-first, model-agnostic coding agent for the terminal. One agent loop, twelve built-in tools, Code Mode, visible subagents, and durable sessions. No account or control plane required.";
export const productVersion = "1.1.2";
export const repositoryUrl = "https://github.com/beast-ofcourse/atom-lite";

export function structuredData() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: siteName,
        description: siteDescription,
        inLanguage: "en",
        publisher: { "@id": `${siteUrl}/#organization` },
      },
      {
        "@type": "Organization",
        "@id": `${siteUrl}/#organization`,
        name: siteName,
        url: siteUrl,
        description:
          "Maintainers of Atom-lite, a local-first coding agent for the terminal.",
        sameAs: [repositoryUrl],
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${siteUrl}/#software`,
        name: siteName,
        url: siteUrl,
        description: siteDescription,
        applicationCategory: "DeveloperApplication",
        operatingSystem: "Node.js 22.19 or newer",
        softwareVersion: productVersion,
        isAccessibleForFree: true,
        installUrl: "https://www.npmjs.com/package/atom-lite",
        codeRepository: repositoryUrl,
        keywords:
          "coding agent, local-first, model-agnostic, terminal, TUI, Ollama, Gemini, OpenAI-compatible, MCP, Pi extensions, Lua extensions, Code Mode, subagents",
        publisher: { "@id": `${siteUrl}/#organization` },
      },
    ],
  };
}

export function breadcrumbData(
  items: { name: string; url: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function faqData() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What is Atom-lite?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Atom-lite is a local-first, model-agnostic coding agent for the terminal. It ships one agent loop, twelve built-in tools, visible subagents, Code Mode, a conflict-aware scheduler, and durable resumable sessions.",
        },
      },
      {
        "@type": "Question",
        name: "Is Atom-lite a fork of Pi?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. Atom-lite's agent harness is built from scratch. It hosts Pi coding-agent extensions in-process and also loads Lua extensions through the same extension host.",
        },
      },
      {
        "@type": "Question",
        name: "Does Atom-lite need a cloud account or telemetry?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "It needs no cloud account or control plane. Content-free usage telemetry is on by default and opt-out: set DO_NOT_TRACK=1 or ATOM_LITE_TELEMETRY=0, or run /telemetry off. It never sends code, prompts, paths, model names, or provider names.",
        },
      },
      {
        "@type": "Question",
        name: "Which model providers does Atom-lite support?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Twenty built-in presets across OpenAI-compatible endpoints, Ollama, and Gemini adapters, including local servers. The default is the Kilo AI Gateway with a free anonymous model that requires no API key.",
        },
      },
      {
        "@type": "Question",
        name: "What is Code Mode?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "The execute tool runs JavaScript in a confined runtime to orchestrate built-in, extension, and MCP tools in one call. Choose direct, hybrid, or execute surfaces with /codemode or runtime.codeMode.mode.",
        },
      },
      {
        "@type": "Question",
        name: "How do I install Atom-lite?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Run npm install -g atom-lite with Node.js 22.19 or newer, or run a single task with npx atom-lite. No installation is required for the one-shot path.",
        },
      },
      {
        "@type": "Question",
        name: "Are Atom-lite sessions durable?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Sessions are append-only JSONL event logs grouped by workspace. They can be resumed, searched, forked, and compacted while the full transcript is retained.",
        },
      },
    ],
  };
}
