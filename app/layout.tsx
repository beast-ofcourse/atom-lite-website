import type { Metadata } from "next";
import { Bricolage_Grotesque, Geist, Geist_Mono } from "next/font/google";
import JsonLd from "@/components/JsonLd";
import { repositoryUrl, siteDescription, siteName, siteUrl, structuredData } from "@/lib/seo";
import "./globals.css";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const body = Geist({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const mono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Atom-lite — local-first, model-agnostic coding agent",
    template: "%s — Atom-lite",
  },
  description: siteDescription,
  keywords: [
    "coding agent",
    "local-first",
    "model-agnostic",
    "terminal AI agent",
    "Ollama coding agent",
    "Gemini coding agent",
    "OpenAI-compatible agent",
    "MCP tools",
    "Pi extensions",
    "Lua extensions",
    "Code Mode",
    "subagents",
    "durable sessions",
  ],
  authors: [{ name: "Atom-lite contributors", url: repositoryUrl }],
  creator: "Atom-lite contributors",
  publisher: "Atom-lite contributors",
  alternates: { canonical: "/" },
  category: "Developer Tools",
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    siteName,
    title: "Atom-lite — local-first, model-agnostic coding agent",
    description:
      "Tiny core, strong primitives. Run it against local or hosted models with no account or control plane; content-free usage telemetry is opt-out.",
    url: siteUrl,
    locale: "en_US",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: siteName }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Atom-lite — local-first, model-agnostic coding agent",
    description: siteDescription,
    images: ["/opengraph-image"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${mono.variable}`}
    >
      <body>
        <JsonLd data={structuredData()} />
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
