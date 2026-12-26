import Link from "next/link";
import AtomMark from "./AtomMark";
import NpmDownloads from "./NpmDownloads";

export default function SiteHeader({ className }: { className?: string }) {
  return (
    <header className={`topbar wrap ${className ?? ""}`.trim()}>
      <Link className="brand" href="/" aria-label="Atom-lite home">
        <AtomMark />
        <span className="brand-name">atom-lite</span>
      </Link>
      <NpmDownloads />
      <nav className="site-nav" aria-label="Primary">
        <Link href="/docs">Docs</Link>
        <a
          href="https://github.com/beast-ofcourse/atom-lite"
          target="_blank"
          rel="noreferrer noopener"
        >
          GitHub
        </a>
      </nav>
    </header>
  );
}
