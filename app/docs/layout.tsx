import Link from "next/link";
import AtomMark from "@/components/AtomMark";
import { docGroups } from "@/lib/docs";
import { productVersion } from "@/lib/seo";

export default function DocsLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="docs-page">
      <PaperBackdrop />
      <header className="topbar docs-topbar">
        <Link className="brand" href="/" aria-label="Atom-lite home">
          <AtomMark />
          <span className="brand-name">atom-lite</span>
        </Link>
        <nav className="site-nav" aria-label="Primary">
          <Link href="/docs">Docs</Link>
          <a href="https://github.com/beast-ofcourse/atom-lite" target="_blank" rel="noreferrer noopener">
            GitHub
          </a>
        </nav>
      </header>

      <div className="docs-body">
        <aside className="docs-rail" aria-label="Documentation navigation">
          <span className="docs-rail-label">Catalogue</span>
          <nav>
            <Link href="/docs" className="docs-rail-link">
              Index
            </Link>
            {docGroups.map((group) => (
              <div className="docs-rail-group" key={group.title}>
                <span className="docs-rail-group-title">{group.title}</span>
                {group.docs.map((doc) => (
                  <Link
                    href={`/docs/${doc.slug}`}
                    className="docs-rail-link"
                    key={doc.slug}
                  >
                    {doc.title}
                  </Link>
                ))}
              </div>
            ))}
          </nav>
          <div className="docs-rail-foot">
            <span>v{productVersion}</span>
            <span>MIT licensed</span>
          </div>
        </aside>
        <main className="docs-main" id="main">{children}</main>
      </div>
    </div>
  );
}

function PaperBackdrop() {
  return <div className="docs-backdrop" aria-hidden="true" />;
}
