import JsonLd from "./JsonLd";
import { faqData } from "@/lib/seo";

const questions = [
  {
    q: "What is Atom-lite?",
    a: "A local-first, model-agnostic coding agent for the terminal. One agent loop, twelve built-in tools, visible subagents, Code Mode, a conflict-aware scheduler, and durable resumable sessions.",
  },
  {
    q: "Is Atom-lite a fork of Pi?",
    a: "No. Its agent harness is built from scratch. Atom-lite hosts Pi coding-agent extensions in-process and also loads Lua extensions through the same extension host.",
  },
  {
    q: "Does it need a cloud account or telemetry?",
    a: "It needs no cloud account or control plane. Content-free usage telemetry is on by default and opt-out: set DO_NOT_TRACK=1 or ATOM_LITE_TELEMETRY=0, or run /telemetry off. It never sends code, prompts, paths, model names, or provider names.",
  },
  {
    q: "Which model providers work?",
    a: "Twenty built-in presets across OpenAI-compatible, Ollama, and Gemini adapters, including local servers. The default Kilo gateway offers a free anonymous model with no API key.",
  },
  {
    q: "What is Code Mode?",
    a: "The execute tool runs JavaScript in a confined runtime to orchestrate built-in, extension, and MCP tools in one call. Choose direct, hybrid, or execute surfaces with /codemode or runtime.codeMode.mode.",
  },
  {
    q: "How do I install it?",
    a: "npm install -g atom-lite with Node.js 22.19 or newer, or run one task with npx atom-lite without installing.",
  },
  {
    q: "Are sessions durable?",
    a: "Yes. Sessions are append-only JSONL logs grouped by workspace, resumable and searchable, with compaction that retains the full transcript.",
  },
];

export default function Faq() {
  return (
    <section className="chapter chapter-alt" id="questions" aria-labelledby="questions-title">
      <JsonLd data={faqData()} />
      <div className="chapter-wrap wrap">
        <h2 id="questions-title" className="chapter-title">
          Questions, answered.
        </h2>
        <div className="faq-list">
          {questions.map((item) => (
            <details className="faq-item" key={item.q}>
              <summary>
                <span>{item.q}</span>
                <svg
                  className="faq-marker"
                  viewBox="0 0 12 12"
                  aria-hidden="true"
                >
                  <path
                    d="M1 6h10M6 1v10"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                  />
                </svg>
              </summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
