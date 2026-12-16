import Link from "next/link";
import type { ReactNode } from "react";
import { OfficialLogo } from "@/components/official-logo";

function headingWrapClass(title: string, longThreshold: number) {
  if (title.length > 64) return "heading-long heading-extra-long";
  return title.length > longThreshold || title.split(/\s+/).length >= 6
    ? "heading-long"
    : "heading-short";
}

export function PageHero({
  eyebrow,
  title,
  intro,
  actions,
  media,
  compact = false,
  tone = "ivory",
}: {
  eyebrow?: string;
  title: string;
  intro: ReactNode;
  actions?: ReactNode;
  media?: ReactNode;
  compact?: boolean;
  tone?: "ivory" | "blue" | "charcoal";
}) {
  return (
    <section className={`page-hero ${compact ? "compact" : ""} tone-${tone}`}>
      <div className="hero-rule" aria-hidden="true" />
      <div className="hero-copy">
        {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
        <h1 className={headingWrapClass(title, 30)}>{title}</h1>
        <div className="hero-intro">{intro}</div>
        {actions ? <div className="actions">{actions}</div> : null}
      </div>
      {media ? <div className="hero-photograph">{media}</div> : !compact ? (
        <div className="hero-field" aria-hidden="true">
          <OfficialLogo
            variant="white-vertical"
            className="hero-brand-lockup"
            loading="eager"
            sizes="(max-width: 736px) 124px, 200px"
          />
        </div>
      ) : null}
    </section>
  );
}

export function Section({
  id,
  eyebrow,
  title,
  children,
  tone = "ivory",
  narrow = false,
  className = "",
}: {
  id?: string;
  eyebrow?: string;
  title?: string;
  children: ReactNode;
  tone?: "ivory" | "paper" | "blue" | "charcoal";
  narrow?: boolean;
  className?: string;
}) {
  return (
    <section id={id} className={`editorial-section tone-${tone} ${narrow ? "narrow" : ""} ${className}`}>
      <div className="section-inner">
        {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
        {title ? <h2 className={headingWrapClass(title, 36)}>{title}</h2> : null}
        {children}
      </div>
    </section>
  );
}

export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return <Link className="text-link" href={href}>{children}<span aria-hidden="true">→</span></Link>;
}

export function ButtonLink({
  href,
  children,
  secondary = false,
}: {
  href: string;
  children: ReactNode;
  secondary?: boolean;
}) {
  return <Link className={secondary ? "button-link secondary" : "button-link"} href={href}>{children}</Link>;
}

export function CardGrid({ children, columns = 3 }: { children: ReactNode; columns?: 2 | 3 | 4 }) {
  return <div className={`card-grid columns-${columns}`}>{children}</div>;
}

export function EditorialCard({
  number,
  title,
  children,
}: {
  number?: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <article className="editorial-card">
      {number ? <span className="card-number">{number}</span> : null}
      <h3 className={headingWrapClass(title, 28)}>{title}</h3>
      <div>{children}</div>
    </article>
  );
}

export function Split({ children, reverse = false }: { children: ReactNode; reverse?: boolean }) {
  return <div className={reverse ? "split reverse" : "split"}>{children}</div>;
}

export function MediaPlaceholder({ label }: { label: string }) {
  return (
    <div className="media-placeholder" role="img" aria-label={`${label}. Documentary photography has not yet been approved.`}>
      <span className="media-rule" aria-hidden="true" />
      <p>{label}</p>
      <small>Documentary image pending</small>
    </div>
  );
}

export function ReviewNotice({ children }: { children: ReactNode }) {
  return (
    <aside className="review-notice" aria-label="Review status">
      <strong>Review-gated content</strong>
      <p>{children}</p>
    </aside>
  );
}

export function Quote({ children, citation }: { children: ReactNode; citation?: string }) {
  return (
    <blockquote>
      <p>{children}</p>
      {citation ? <cite>{citation}</cite> : null}
    </blockquote>
  );
}

export function Breadcrumbs({ items }: { items: { href?: string; label: string }[] }) {
  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <ol>
        {items.map((item, index) => (
          <li key={`${item.label}-${index}`}>
            {item.href ? <Link href={item.href}>{item.label}</Link> : <span aria-current="page">{item.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
