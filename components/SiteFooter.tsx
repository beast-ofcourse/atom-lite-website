import AtomMark from "./AtomMark";
import NpmDownloads from "./NpmDownloads";
import { productVersion } from "@/lib/seo";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap site-footer-inner">
        <div className="site-footer-brand">
          <div className="brand">
            <AtomMark />
            <span className="brand-name">atom-lite</span>
          </div>
          <p>Local-first, model-agnostic coding agent for the terminal.</p>
        </div>
        <nav className="site-footer-nav" aria-label="Footer">
          <a href="/docs">Documentation</a>
          <a
            href="https://github.com/beast-ofcourse/atom-lite"
            target="_blank"
            rel="noreferrer noopener"
          >
            GitHub
          </a>
          <a
            href="https://www.npmjs.com/package/atom-lite"
            target="_blank"
            rel="noreferrer noopener"
          >
            npm
          </a>
        </nav>
        <div className="site-footer-meta">
          <span>
            v{productVersion} · MIT licensed · Node.js 22.19+
          </span>
          <NpmDownloads />
        </div>
      </div>
    </footer>
  );
}
