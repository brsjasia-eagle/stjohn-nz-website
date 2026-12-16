import type { Metadata } from "next";
import { Breadcrumbs, ButtonLink, PageHero, ReviewNotice, Section, TextLink } from "@/components/editorial";
import { externalLinks } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Our Founder",
  description: "Fr Marie-Dominique Philippe, the abuse he committed, and the Community’s continuing work of truth and reform.",
  path: "/our-story/our-founder",
  reviewGated: true,
});

export default function FounderPage() {
  return (
    <>
      <Breadcrumbs items={[{ href: "/", label: "Home" }, { href: "/our-story", label: "Our Story" }, { label: "Our Founder" }]} />
      <PageHero compact eyebrow="Our Story" title="Fr Marie-Dominique Philippe: our founder, his abuse, and the Community today" intro={<ReviewNotice>This page is a controlled review draft. Its architecture is approved, but final public wording requires safeguarding, ecclesiastical, canonical and legal review.</ReviewNotice>} />
      <Section eyebrow="Foundation" title="Fr Marie-Dominique Philippe and the beginning" tone="paper">
        <p>Official Community history dates the foundation to 8 December 1975. Fr Marie-Dominique Philippe served as founder and Prior General until 2001.</p>
        <p>Any account of what the early Community received must be told alongside—not instead of—the truth about his abuse and the institutional failures that followed.</p>
      </Section>
      <Section eyebrow="Direct acknowledgement" title="Abuse committed by the founder" tone="charcoal">
        <p className="lead">Fr Marie-Dominique Philippe committed serious sexual and spiritual abuse.</p>
        <p>Other members also committed abuse. The Community has acknowledged failures in its institutions and formation that contributed to harm.</p>
      </Section>
      <Section eyebrow="A decisive change" title="The founder is no longer the norm of the charism" tone="paper">
        <p>The 2019 General Chapter formally stated that, because of his grave abuses, Fr Marie-Dominique Philippe cannot serve as a model or norm for actualising the charism today.</p>
        <p>In 2022 the General Chapter expressed the charism independently of the founder and removed the founder’s Rule of Life as a reference for current Community life.</p>
        <ReviewNotice>Final explanatory language about the founder, charism and foundational texts remains subject to safeguarding, ecclesiastical, canonical and legal review.</ReviewNotice>
      </Section>
      <Section eyebrow="Investigation" title="To Understand and to Heal" tone="blue">
        <p>The report was published in 2023 after an interdisciplinary investigation mandated by the 2019 General Chapter.</p>
        <a className="button-link" href={externalLinks.understandAndHeal.url} rel="noreferrer">Read the official report release</a>
      </Section>
      <Section eyebrow="Continuing responsibility" title="Why we speak about this openly" tone="ivory">
        <p className="lead">Anyone considering our Community has a right to know this history, the harm suffered by victims, what has been acknowledged, and the reforms that continue today.</p>
        <p>The Community does not claim that reform is complete or that acknowledging reform erases the past.</p>
        <div className="actions"><ButtonLink href="/safeguarding">Safeguarding and reporting</ButtonLink><TextLink href="/our-story">Return to Our Story</TextLink></div>
      </Section>
    </>
  );
}
