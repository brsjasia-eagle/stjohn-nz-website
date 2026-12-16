import Link from "next/link";
import { externalLinks, siteConfig } from "@/config/site";
import { OfficialLogo } from "@/components/official-logo";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-intro">
        <Link className="footer-brand" href="/" aria-label="Community of St. John New Zealand — home">
          <OfficialLogo
            variant="white-horizontal"
            className="footer-logo"
            loading="eager"
            sizes="(max-width: 736px) 224px, 272px"
          />
        </Link>
        <div>
          <p className="eyebrow light">Christchurch · New Zealand</p>
          <p className="footer-statement">A life of friendship with Christ.</p>
        </div>
      </div>
      <div className="footer-grid">
        <nav aria-label="Footer navigation" className="footer-links">
          <Link href="/safeguarding">Safeguarding</Link>
          <Link href="/privacy">Privacy</Link>
          <Link href="/donate">Donate</Link>
          <Link href="/contact">Contact</Link>
        </nav>
        <nav aria-label="Related websites" className="footer-links">
          <a href={externalLinks.holyFamily.url} rel="noreferrer">Holy Family Parish</a>
          <a href={externalLinks.international.url} rel="noreferrer">International Community</a>
        </nav>
        <address>
          {siteConfig.address.lines.map((line) => <span key={line}>{line}</span>)}
          <small>Visits are by prior arrangement.</small>
        </address>
      </div>
      <div className="footer-base">
        <p>© {new Date().getFullYear()} Community of St. John New Zealand</p>
        <p>Sandbox review build · not approved for public launch</p>
      </div>
    </footer>
  );
}
