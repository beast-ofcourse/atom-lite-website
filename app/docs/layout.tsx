import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import { docGroups } from "@/lib/docs";
import { productVersion } from "@/lib/seo";

export default function DocsLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="docs-page">
      <PaperBackdrop />
      <SiteHeader className="docs-topbar" />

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
