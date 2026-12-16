import type { Metadata } from "next";
import { Breadcrumbs, ButtonLink, CardGrid, EditorialCard, MediaPlaceholder, PageHero, ReviewNotice, Section, Split, TextLink } from "@/components/editorial";
import { brotherProfiles, externalLinks, siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({ title: "In New Zealand", description: "The brothers’ priory, prayer and mission in Christchurch and New Zealand.", path: "/in-new-zealand" });

export default function InNewZealandPage() {
  return (
    <>
      <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "In New Zealand" }]} />
      <PageHero eyebrow="In New Zealand" title="Rooted here. Sent for others." intro={<p>Stella Maris Priory in Christchurch is our home of prayer, fraternity and service in the local Church.</p>} actions={<ButtonLink href="/in-new-zealand/meet-the-brothers">Meet the brothers</ButtonLink>} />

      <Section eyebrow="Stella Maris Priory" title="A priory in Christchurch" tone="paper">
        <Split>
          <MediaPlaceholder label="Stella Maris Priory" />
          <div className="split-copy">
            <p className="lead">The priory is a religious house: a place of prayer, common life, study, work and welcome.</p>
            <address className="contact-panel">
              {siteConfig.address.lines.map((line) => <span key={line}>{line}<br /></span>)}
            </address>
            <p>It is the brothers’ religious home, not a public office. Visits are by prior arrangement; please do not arrive without contacting us first.</p>
            <TextLink href="/contact">Arrange a visit</TextLink>
          </div>
        </Split>
      </Section>

      <Section eyebrow="A real fraternity" title="Meet the brothers" tone="ivory">
        <p className="lead">Meet the brothers through their personal vocation stories.</p>
        {siteConfig.reviewMode ? <ReviewNotice>Fr John’s revised first-person profile is visible for his final production approval. Fr Sean Mary’s and Fr Michael Therese’s profiles, and all profile photography, remain awaiting individual approval.</ReviewNotice> : null}
        <CardGrid columns={3}>
          {brotherProfiles.map((profile) => (
            <EditorialCard key={profile.displayName} title={profile.displayName}>
              {profile.enabled && siteConfig.reviewMode ? <><p>{profile.roles.join(" · ")}</p><p>Read his first-person vocation story.</p></> : <p>Profile in preparation.</p>}
            </EditorialCard>
          ))}
        </CardGrid>
        <div className="actions"><TextLink href="/in-new-zealand/meet-the-brothers">Meet the brothers</TextLink></div>
      </Section>

      <Section eyebrow="One local apostolate" title="Holy Family Parish" tone="paper">
        <Split>
          <div className="split-copy">
            <p>The brothers serve at Holy Family Parish as one important expression of their mission in the local Church.</p>
            <p>For Mass times, sacraments and parish programmes, visit the parish website.</p>
            <a className="text-link" href={externalLinks.holyFamily.url} rel="noreferrer">Visit Holy Family Parish <span aria-hidden="true">↗</span></a>
          </div>
          <MediaPlaceholder label="Service of the local Church" />
        </Split>
      </Section>

      <Section eyebrow="University and young adults" title="Accompanying questions of faith and life" tone="ivory">
        <p className="lead">University ministry expresses the brothers’ intellectual life, accompaniment and mission among young adults.</p>
        <ReviewNotice>Specific current ministry details and a stable public link remain omitted until confirmed.</ReviewNotice>
      </Section>

      <Section eyebrow="Encounter the source" title="Pray with us" tone="charcoal">
        <p className="lead">Join the brothers for designated times of prayer and Eucharistic adoration by arrangement.</p>
        <p>Everyone is welcome to enquire, whether or not discerning a vocation.</p>
        <ReviewNotice>Exact public prayer times remain omitted until confirmed.</ReviewNotice>
        <div className="actions"><ButtonLink href="/in-new-zealand/pray-with-us">Plan a visit to pray</ButtonLink></div>
      </Section>

      <Section eyebrow="New Zealand and Oceania" title="Rooted in a wider fraternity" tone="blue">
        <p>The priory shares in the wider life of the Community in Asia and Oceania. We foster vocations rooted in New Zealand, with the missionary openness of religious life.</p>
        <div className="actions"><ButtonLink href="/vocations#mission-at-home">Vocations in New Zealand and Oceania</ButtonLink><a className="text-link" href={externalLinks.international.url} rel="noreferrer">International Community <span aria-hidden="true">↗</span></a></div>
      </Section>
    </>
  );
}
