import type { Metadata } from "next";
import { Breadcrumbs, ButtonLink, CardGrid, EditorialCard, PageHero, ReviewNotice, Section } from "@/components/editorial";
import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({ title: "Pray With Us", description: "Arrange to join the brothers for designated times of prayer in Christchurch.", path: "/in-new-zealand/pray-with-us" });

export default function PrayWithUsPage() {
  return (
    <>
      <Breadcrumbs items={[{ href: "/", label: "Home" }, { href: "/in-new-zealand", label: "In New Zealand" }, { label: "Pray With Us" }]} />
      <PageHero compact eyebrow="In New Zealand" title="Pray with us" intro={<><p>Prayer is at the heart of our common life. Visitors may join the brothers for designated times of prayer and Eucharistic adoration by arrangement.</p><p>You do not need to be discerning a vocation, and you do not need to know the prayers beforehand.</p></>} actions={<ButtonLink href="/contact">Arrange a visit</ButtonLink>} />
      <Section eyebrow="What you may encounter" title="Prayer in the life of the priory" tone="paper">
        <CardGrid columns={4}>
          <EditorialCard title="Silent prayer"><p>Time before Christ in silence.</p></EditorialCard>
          <EditorialCard title="Liturgy of the Hours"><p>The common prayer of the Church with the brothers.</p></EditorialCard>
          <EditorialCard title="Eucharistic adoration"><p>Prayer before Christ in the Blessed Sacrament.</p></EditorialCard>
          <EditorialCard title="The Eucharist"><p>At the heart of Catholic and religious life.</p></EditorialCard>
        </CardGrid>
      </Section>
      <Section eyebrow="Before you come" title="Visits are by prior arrangement" tone="ivory">
        <div className="contact-panel">
          <address>{siteConfig.address.lines.map((line) => <span key={line}>{line}</span>)}</address>
          <p><strong>Please contact us before coming.</strong> The priory is the brothers’ religious home, not a public office.</p>
          <ReviewNotice>Exact prayer times and arrival instructions remain omitted until confirmed.</ReviewNotice>
          <div className="actions"><ButtonLink href="/contact">Arrange a visit</ButtonLink></div>
        </div>
      </Section>
    </>
  );
}
