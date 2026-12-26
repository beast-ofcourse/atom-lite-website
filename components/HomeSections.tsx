"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";

const tools: { name: string; purpose: string }[] = [
  { name: "read", purpose: "Inspect files, directories, images, and PDFs, with ranges" },
  { name: "write", purpose: "Create or replace a file; runs the configured formatter" },
  { name: "edit", purpose: "Find-and-replace with exact, Unicode, and line-wise fallbacks" },
  { name: "bash", purpose: "Run a shell command; tests, git, builds, formatters" },
  { name: "grep", purpose: "Regex content search with ripgrep, JavaScript fallback" },
  { name: "glob", purpose: "Find files matching a glob pattern" },
  { name: "webfetch", purpose: "Fetch a URL and convert HTML to markdown" },
  { name: "websearch", purpose: "Search the web and return ranked results" },
  { name: "task", purpose: "Inspect, wait on, cancel, apply, or list background jobs" },
  { name: "goal", purpose: "Read the session goal and request completion with evidence" },
  { name: "question", purpose: "Ask you to choose an option or type an answer mid-turn" },
  { name: "tool_search", purpose: "Search deferred and Code Mode tools with BM25" },
];

const providers = [
  {
    tag: "01",
    name: "OpenAI-compatible",
    detail:
      "LM Studio, llama.cpp, Kilo, OpenAI, Anthropic, OpenRouter, Groq, Mistral, xAI — any compatible endpoint.",
  },
  {
    tag: "02",
    name: "Ollama",
    detail: "Native Ollama chat API for models running on your own machine.",
  },
  {
    tag: "03",
    name: "Gemini",
    detail: "The official Gemini API, with the same profile-based switching.",
  },
];

const INSTALL = "npm install -g atom-lite";

export default function HomeSections() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);
  const resetRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    gsap.registerPlugin(ScrollTrigger, DrawSVGPlugin);

    const mm = gsap.matchMedia();
    mm.add(
      { reduce: "(prefers-reduced-motion: reduce)", all: "(min-width: 0px)" },
      (context) => {
        if (context.conditions?.reduce) return;
        const q = gsap.utils.selector(root);

        const diagram = gsap.timeline({
          scrollTrigger: { trigger: ".js-diagram", start: "top 80%", once: true },
          defaults: { ease: "expo.out" },
        });
        diagram
          .from(q(".js-diagram-branch"), {
            scale: 0.92,
            autoAlpha: 0,
            duration: 0.7,
            stagger: 0.08,
          })
          .from(
            q(".js-diagram-line"),
            { drawSVG: "0%", duration: 0.9, stagger: 0.06 },
            0.15
          )
          .from(
            q(".js-diagram-core"),
            { scale: 0.9, autoAlpha: 0, duration: 0.8 },
            0.2
          );

        gsap.from(q(".js-feature-row"), {
          y: 22,
          autoAlpha: 0,
          duration: 0.7,
          stagger: 0.06,
          ease: "expo.out",
          scrollTrigger: {
            trigger: ".feature-sheet",
            start: "top 82%",
            once: true,
          },
        });

        gsap.from(q(".js-index-row"), {
          x: -18,
          autoAlpha: 0,
          duration: 0.6,
          stagger: 0.035,
          ease: "expo.out",
          scrollTrigger: { trigger: ".tool-index", start: "top 82%", once: true },
        });

        gsap.from(q(".js-provider"), {
          y: 24,
          autoAlpha: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: "expo.out",
          scrollTrigger: { trigger: ".provider-list", start: "top 82%", once: true },
        });

        gsap.from(q(".js-session-frame"), {
          y: 26,
          scale: 0.97,
          autoAlpha: 0,
          duration: 0.85,
          ease: "expo.out",
          scrollTrigger: {
            trigger: ".js-session-frame",
            start: "top 82%",
            once: true,
          },
        });

        gsap.from(q(".js-browser-shot"), {
          y: 28,
          autoAlpha: 0,
          duration: 0.8,
          stagger: 0.14,
          ease: "expo.out",
          scrollTrigger: {
            trigger: ".browser-gallery",
            start: "top 82%",
            once: true,
          },
        });

        gsap.from(q(".js-close-reveal"), {
          y: 18,
          autoAlpha: 0,
          duration: 0.7,
          stagger: 0.06,
          ease: "expo.out",
          scrollTrigger: { trigger: ".chapter-close", start: "top 82%", once: true },
        });

        return () => {
          diagram.kill();
        };
      },
      root
    );

    return () => {
      mm.revert();
      if (resetRef.current) clearTimeout(resetRef.current);
    };
  }, []);

  async function copyInstall() {
    try {
      await navigator.clipboard.writeText(INSTALL);
    } catch {
      const field = document.createElement("textarea");
      field.value = INSTALL;
      document.body.appendChild(field);
      field.select();
      document.execCommand("copy");
      field.remove();
    }
    setCopied(true);
    if (resetRef.current) clearTimeout(resetRef.current);
    resetRef.current = setTimeout(() => setCopied(false), 1400);
  }

  return (
    <div className="sections" ref={rootRef}>
      <section
        className="chapter chapter-features"
        id="features"
        aria-labelledby="features-title"
      >
        <div className="chapter-wrap wrap">
          <h2 id="features-title" className="chapter-title">
            Built from scratch. Extended at the edges.
          </h2>
          <p className="chapter-lede">
            Eight things you notice in the first minute with Atom-lite.
          </p>
          <ul className="feature-sheet">
            <li className="feature-row feature-row-wide js-feature-row">
              <h3 className="feature-head">Not a fork of Pi.</h3>
              <p className="feature-detail">
                A complete coding agent built from scratch — its own agent
                loop, tool registry, scheduler, and runtime.
              </p>
            </li>
            <li className="feature-row js-feature-row">
              <h3 className="feature-head">Pi extensions, plus Lua.</h3>
              <p className="feature-detail">
                Hosts the Pi extension system in-process and loads Lua
                extensions through the same host. Scaffold one with{" "}
                <code>atom-lite extension new --lang lua</code>.
              </p>
            </li>
            <li className="feature-row js-feature-row">
              <h3 className="feature-head">Code Mode for MCP.</h3>
              <p className="feature-detail">
                MCP servers default to Code Mode exposure, so their tools join
                one confined script instead of flooding the context window.
                Override per server or per tool.
              </p>
            </li>
            <li className="feature-row js-feature-row">
              <h3 className="feature-head">Code Mode for built-ins.</h3>
              <p className="feature-detail">
                <code>execute</code> orchestrates built-in, extension, and MCP
                tools in one JavaScript call. Pick direct, hybrid, or execute
                with <code>/codemode</code> or{" "}
                <code>runtime.codeMode.mode</code>.
              </p>
            </li>
            <li className="feature-row js-feature-row">
              <h3 className="feature-head">Every built-in tool is a switch.</h3>
              <p className="feature-detail">
                <code>/tools</code> toggles built-in, extension, and MCP tools;
                locked rows explain why. Changes apply from the next turn, and{" "}
                <code>runtime.disabledTools</code> persists them.
              </p>
            </li>
            <li className="feature-row js-feature-row">
              <h3 className="feature-head">Rough prompt? Shift+Tab.</h3>
              <p className="feature-detail">
                Rewrites your draft prompt in place through the hidden
                prompt-engineer model under <code>promptRewrite</code>, and
                leaves it untouched if the rewrite fails.
              </p>
            </li>
            <li className="feature-row js-feature-row">
              <h3 className="feature-head">Side question? /btw.</h3>
              <p className="feature-detail">
                Answers from session context with no tools and no turn
                history, so asking a tangent never derails the run.
              </p>
            </li>
            <li className="feature-row feature-row-wide js-feature-row">
              <h3 className="feature-head">Subagents in plain sight.</h3>
              <p className="feature-detail">
                Watch every worker&rsquo;s live transcript, stop one, or stop
                all — <code>ctrl+g</code> in the terminal, the Subagents tab in
                the browser. Mutating workers run in an isolated git worktree
                by default.
              </p>
            </li>
          </ul>
        </div>
      </section>

      <section className="chapter chapter-alt" id="why" aria-labelledby="why-title">
        <div className="chapter-wrap wrap">
          <h2 id="why-title" className="chapter-title">
            A small core, not a small agent.
          </h2>
          <p className="chapter-lede">
            Atom-lite ships one agent loop, one conversation, one registry, and
            twelve built-in tools. Everything past that is added at the edges,
            so the harness stays readable while the agent grows.
          </p>
          <div
            className="diagram js-diagram"
            role="img"
            aria-label="One agent loop at the centre, extended by Pi extensions, MCP servers, skills, and interchangeable providers"
          >
            <ul className="diagram-mobile" aria-hidden="true">
              <li>
                <strong>One agent loop</strong>
                <span>scheduler · context · safety</span>
              </li>
              <li>
                <strong>Pi extensions</strong>
                <span>tools · commands · events</span>
              </li>
              <li>
                <strong>MCP servers</strong>
                <span>external tool catalogues</span>
              </li>
              <li>
                <strong>Skills</strong>
                <span>project + global</span>
              </li>
              <li>
                <strong>Providers</strong>
                <span>local or hosted adapters</span>
              </li>
            </ul>
            <svg viewBox="0 0 900 380" aria-hidden="true">
              <g className="js-diagram-branch diagram-branch">
                <rect x="24" y="26" width="212" height="74" rx="3" />
                <text x="40" y="54" className="diagram-label">
                  PI + LUA EXTENSIONS
                </text>
                <text x="40" y="78" className="diagram-note">
                  tools · commands · events
                </text>
              </g>
              <g className="js-diagram-branch diagram-branch">
                <rect x="664" y="26" width="212" height="74" rx="3" />
                <text x="680" y="54" className="diagram-label">
                  MCP SERVERS
                </text>
                <text x="680" y="78" className="diagram-note">
                  external tool catalogues
                </text>
              </g>
              <g className="js-diagram-branch diagram-branch">
                <rect x="24" y="280" width="212" height="74" rx="3" />
                <text x="40" y="308" className="diagram-label">
                  SKILLS
                </text>
                <text x="40" y="332" className="diagram-note">
                  project + global
                </text>
              </g>
              <g className="js-diagram-branch diagram-branch">
                <rect x="664" y="280" width="212" height="74" rx="3" />
                <text x="680" y="308" className="diagram-label">
                  PROVIDERS
                </text>
                <text x="680" y="332" className="diagram-note">
                  local or hosted adapters
                </text>
              </g>
              <g className="diagram-lines" fill="none" strokeWidth="1.4">
                <path className="js-diagram-line" d="M236 63 H450 V164" />
                <path className="js-diagram-line" d="M664 63 H450 V164" />
                <path className="js-diagram-line" d="M236 317 H450 V216" />
                <path className="js-diagram-line" d="M664 317 H450 V216" />
              </g>
              <g className="js-diagram-core diagram-core">
                <rect x="350" y="150" width="200" height="80" rx="3" />
                <text
                  x="450"
                  y="185"
                  textAnchor="middle"
                  className="diagram-core-label"
                >
                  ONE AGENT LOOP
                </text>
                <text x="450" y="209" textAnchor="middle" className="diagram-note">
                  scheduler · context · safety
                </text>
              </g>
            </svg>
          </div>
        </div>
      </section>

      <section className="chapter" id="tools" aria-labelledby="tools-title">
        <div className="chapter-wrap wrap">
          <h2 id="tools-title" className="chapter-title">
            Twelve tools. Nothing hidden.
          </h2>
          <p className="chapter-lede">
            The whole built-in catalogue fits on one page, plus Code Mode&rsquo;s{" "}
            <code>execute</code> and optional LSP tools. Tests, git, builds, and
            package managers run through <code>bash</code> — there is no second,
            invisible tool layer.
          </p>
          <ol className="tool-index">
            {tools.map((tool, index) => (
              <li className="js-index-row" key={tool.name}>
                <span className="tool-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <code className="tool-name">{tool.name}</code>
                <span className="tool-purpose">{tool.purpose}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section
        className="chapter chapter-alt"
        id="providers"
        aria-labelledby="providers-title"
      >
        <div className="chapter-wrap wrap">
          <h2 id="providers-title" className="chapter-title">
            Bring your own model.
          </h2>
          <p className="chapter-lede">
            Provider profiles combine endpoint, model, auth source, and options.
            Switching profiles mid-tool-exchange is refused, so a run never
            silently changes brains.
          </p>
          <div className="provider-list">
            {providers.map((provider) => (
              <article className="provider js-provider" key={provider.name}>
                <span className="provider-tag">{provider.tag}</span>
                <h3>{provider.name}</h3>
                <p>{provider.detail}</p>
              </article>
            ))}
          </div>
          <p className="chapter-footnote">
            Out of the box: the Kilo AI Gateway with a free, anonymous,
            rate-limited model. No key required to start.
          </p>
        </div>
      </section>

      <section
        className="chapter"
        id="sessions"
        aria-labelledby="sessions-title"
      >
        <div className="chapter-wrap wrap">
          <h2 id="sessions-title" className="chapter-title">
            Every session is a file you own.
          </h2>
          <p className="chapter-lede">
            Sessions are append-only JSONL event logs, grouped by workspace and
            resumable across restarts. Compact older context without losing the
            transcript; search titles and content from the command line.
          </p>
          <div className="session-frame js-session-frame">
            <video
              controls
              preload="none"
              poster="/assets/demo-session-poster.jpg"
              aria-label="Real Atom-lite terminal session recording"
              width={1920}
              height={1080}
            >
              <source src="/assets/demo-session.mp4" type="video/mp4" />
            </video>
          </div>
        </div>
      </section>

      <section
        className="chapter chapter-alt"
        id="browser"
        aria-labelledby="browser-title"
      >
        <div className="chapter-wrap wrap">
          <h2 id="browser-title" className="chapter-title">
            In the browser, when you want it.
          </h2>
          <p className="chapter-lede">
            <code>atom-lite --serve</code> opens the same runtime, tools,
            sessions, and approvals on localhost. The server binds 127.0.0.1
            only; <code>--share</code> binds on your LAN and prints a QR code
            for a phone on the same network.
          </p>
          <div className="browser-gallery">
            <figure className="browser-shot js-browser-shot">
              <img
                src="/assets/Dark-theme-card.png"
                alt="Real Atom-lite browser UI in the dark theme"
                width={1200}
                height={675}
                loading="lazy"
                decoding="async"
              />
              <figcaption>
                <span>Dark theme</span>
                <span>Real capture</span>
              </figcaption>
            </figure>
            <figure className="browser-shot js-browser-shot">
              <img
                src="/assets/Light-theme-card.png"
                alt="Real Atom-lite browser UI in the light theme"
                width={1200}
                height={675}
                loading="lazy"
                decoding="async"
              />
              <figcaption>
                <span>Light theme</span>
                <span>Real capture</span>
              </figcaption>
            </figure>
          </div>
          <p className="chapter-footnote">
            <code>atom-lite --serve</code> prints a localhost URL with a
            per-run token. Treat it as a secret while the server runs. Share
            mode uses plain HTTP on the local network and relies on that token
            for access.
          </p>
        </div>
      </section>

      <section
        className="chapter chapter-close"
        id="start"
        aria-labelledby="start-title"
      >
        <div className="chapter-wrap wrap">
          <h2 id="start-title" className="chapter-title js-close-reveal">
            Start in one command.
          </h2>
          <p className="chapter-lede js-close-reveal">
            Requires Node.js 22.19 or newer. No account, no control plane.
            Content-free usage telemetry is opt-out.
          </p>
          <button
            type="button"
            className="command command-primary close-command js-close-reveal"
            onClick={copyInstall}
          >
            <span className="command-text">{INSTALL}</span>
            <span className="copy-button" aria-hidden="true">
              <svg viewBox="0 0 20 20" className="copy-icon">
                <rect
                  x="6.5"
                  y="6.5"
                  width="10"
                  height="10"
                  rx="1.6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.4"
                />
                <path
                  d="M13.5 4.5h-8a1 1 0 0 0-1 1v8"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <span className="sr-only" aria-live="polite">
              {copied ? "Install command copied" : ""}
            </span>
          </button>
          <p className="copy-note is-visible" role="status">
            {copied ? "Install command copied." : "\u00a0"}
          </p>
          <nav className="close-links js-close-reveal" aria-label="Next steps">
            <a href="/docs">Read the documentation</a>
            <a
              href="https://github.com/beast-ofcourse/atom-lite"
              target="_blank"
              rel="noreferrer noopener"
            >
              View the source
            </a>
          </nav>
        </div>
      </section>
    </div>
  );
}
