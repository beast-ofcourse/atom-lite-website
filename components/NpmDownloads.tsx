"use client";

import { useEffect, useState } from "react";

const formatter = new Intl.NumberFormat("en-US");

type DownloadsState =
  | { status: "loading" }
  | { status: "ready"; total: number }
  | { status: "error" };

export default function NpmDownloads() {
  const [state, setState] = useState<DownloadsState>({ status: "loading" });

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        const response = await fetch("/api/npm-downloads", {
          signal: controller.signal,
        });
        if (!response.ok) {
          throw new Error(`npm downloads request failed: ${response.status}`);
        }
        const payload: unknown = await response.json();
        const total =
          typeof payload === "object" && payload !== null && "total" in payload
            ? (payload as { total?: unknown }).total
            : undefined;
        if (typeof total !== "number" || !Number.isFinite(total)) {
          throw new Error("npm downloads response had no total");
        }
        setState({ status: "ready", total });
      } catch {
        if (controller.signal.aborted) return;
        setState({ status: "error" });
      }
    }

    load();
    return () => controller.abort();
  }, []);

  const value =
    state.status === "ready"
      ? formatter.format(state.total)
      : state.status === "loading"
        ? "···"
        : "—";

  return (
    <a
      className="npm-stat"
      href="https://www.npmjs.com/package/atom-lite"
      target="_blank"
      rel="noreferrer noopener"
    >
      <svg className="npm-stat-icon" viewBox="0 0 14 14" aria-hidden="true">
        <path
          d="M7 1.6v9.1M3.3 7.3 7 11l3.7-3.7M2 12.8h10"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="npm-stat-label">npm total downloads</span>
      <span className="npm-stat-value" aria-live="polite">
        {value}
      </span>
    </a>
  );
}
