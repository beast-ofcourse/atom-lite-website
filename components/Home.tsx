"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import AtomMark from "./AtomMark";
import PaperShader from "./PaperShader";

const tools = [
  "read",
  "write",
  "edit",
  "bash",
  "grep",
  "glob",
  "webfetch",
  "websearch",
  "task",
  "goal",
  "question",
  "tool_search",
];

const INSTALL = "npm install -g atom-lite";
const NPX = 'npx atom-lite "fix the failing test"';

function CopyIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" className="copy-icon">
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
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" className="copy-icon">
      <path
        d="M4.5 10.5 8.2 14.2 15.5 6.2"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Home() {
  const rootRef = useRef<HTMLElement>(null);
  const resetRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [copied, setCopied] = useState<"install" | "npx" | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const mm = gsap.matchMedia();
    mm.add(
      {
        reduce: "(prefers-reduced-motion: reduce)",
        all: "(min-width: 0px)",
      },
      (context) => {
        if (context.conditions?.reduce) return;

        // Motion is additive: every element is already visible, so a slow
        // hydrate never flashes content out or leaves a region looking absent.
        const timeline = gsap.timeline({ defaults: { ease: "expo.out" } });
        timeline
          .from(".js-topbar", { y: -14, duration: 0.6 }, 0)
          .from(".js-install", { y: 26, scale: 0.985, duration: 0.9 }, 0.05)
          .from(
            ".js-rule",
            { scaleX: 0, transformOrigin: "left center", duration: 0.8 },
            0.4,
          )
          .from(
            ".js-stamp",
            {
              scale: 1.35,
              rotation: -24,
              duration: 0.7,
              ease: "back.out(1.9)",
            },
            0.58,
          )
          .from(".js-tools", { y: 10, duration: 0.6 }, 0.75);

        return () => timeline.kill();
      },
      root,
    );

    return () => {
      mm.revert();
      if (resetRef.current) clearTimeout(resetRef.current);
    };
  }, []);

  async function copy(text: string, key: "install" | "npx") {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const field = document.createElement("textarea");
      field.value = text;
      field.style.position = "fixed";
      field.style.opacity = "0";
      document.body.appendChild(field);
      field.select();
      document.execCommand("copy");
      field.remove();
    }
    setCopied(key);
    if (resetRef.current) clearTimeout(resetRef.current);
    resetRef.current = setTimeout(() => setCopied(null), 1400);
  }

  return (
    <div className="page" ref={rootRef as React.RefObject<HTMLDivElement>}>
      <PaperShader />

      <header className="topbar wrap js-topbar">
        <a className="brand" href="/" aria-label="Atom-lite home">
          <AtomMark />
          <span className="brand-name">atom-lite</span>
        </a>
        <nav className="site-nav" aria-label="Primary">
          <a href="/docs">Docs</a>
          <a
            href="https://github.com/beast-ofcourse/atom-lite"
            target="_blank"
            rel="noreferrer noopener"
          >
            GitHub
          </a>
        </nav>
      </header>

      <main className="stage" id="main">
        <section className="install-card js-install" aria-labelledby="product-name">
          <h1 id="product-name" className="product-name">
            atom-lite
          </h1>
          <p className="pitch">
            Local-first, model-agnostic coding agent for the terminal.
          </p>
          <div className="rule js-rule" aria-hidden="true" />
          <p className="mechanism">
            One agent loop. Twelve built-in tools. Durable sessions you can
            resume. Extend it with Pi extensions, Lua extensions, MCP, and
            skills. No account or control plane required; content-free usage
            telemetry is opt-out.
          </p>

          <div className="install-block">
            <span className="field-label" id="install-label">
              Install
            </span>
            <button
              type="button"
              className="command command-primary"
              onClick={() => copy(INSTALL, "install")}
              aria-describedby="install-label"
            >
              <span className="command-text">{INSTALL}</span>
              <span className="copy-button" aria-hidden="true">
                {copied === "install" ? <CheckIcon /> : <CopyIcon />}
              </span>
              <span className="sr-only" aria-live="polite">
                {copied === "install" ? "Copied install command" : ""}
              </span>
            </button>
            <button
              type="button"
              className="command command-secondary"
              onClick={() => copy(NPX, "npx")}
            >
              <span className="command-text">{NPX}</span>
              <span className="copy-button" aria-hidden="true">
                {copied === "npx" ? <CheckIcon /> : <CopyIcon />}
              </span>
              <span className="sr-only" aria-live="polite">
                {copied === "npx" ? "Copied one-shot command" : ""}
              </span>
            </button>
            <p className={`copy-note ${copied ? "is-visible" : ""}`} role="status">
              {copied === "install"
                ? "Install command copied."
                : copied === "npx"
                  ? "One-shot command copied."
                  : "\u00a0"}
            </p>
          </div>

          <div className="card-number" aria-hidden="true">
            <span>CATALOGUE</span>
            <strong>001</strong>
          </div>
          <div className="stamp js-stamp" aria-hidden="true">
            <span>LOCAL</span>
            <span>FIRST</span>
          </div>
        </section>

        <section className="tui-stage" aria-label="Atom-lite terminal interface">
          <div className="tui-frame">
            <img
              className="tui-capture"
              src="/assets/Atom-lite-tui.png"
              alt="Atom-lite terminal interface: pixel atom logo, a startup tip, Extensions listing web-scraper, MCP listing playwright as disabled over stdio, an empty prompt with a cursor, and a status bar showing the free model, yolo mode and ready state."
              width={1490}
              height={876}
              decoding="async"
            />
          </div>
          <p className="tui-caption">TUI · startup screen</p>
        </section>
      </main>

      <footer className="tool-strip wrap js-tools" aria-label="Built-in tools">
        <span className="tool-strip-label">Twelve tools</span>
        <ul>
          {tools.map((tool) => (
            <li key={tool}>{tool}</li>
          ))}
        </ul>
      </footer>
    </div>
  );
}
