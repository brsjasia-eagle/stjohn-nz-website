import type { Metadata } from "next";
import { Breadcrumbs, ButtonLink, CardGrid, EditorialCard, PageHero, Quote, Section, Split } from "@/components/editorial";
import { vocationContact } from "@/config/site";
import { CommunityPhoto } from "@/components/community-photo";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({ title: "Come and See", description: "Experience the ordinary rhythm of the brothers’ life as a later step in free discernment.", path: "/vocations/come-and-see" });

export default function ComeAndSeePage() {
  return (
    <>
      <Breadcrumbs items={[{ href: "/", label: "Home" }, { href: "/vocations", label: "Vocations" }, { label: "Come and See" }]} />
      <PageHero compact eyebrow="Vocations" title="Come and see" intro={<><p>A Come and See is an opportunity to spend time with the brothers and experience something of the ordinary rhythm of our life.</p><p>It is not an application weekend, and it does not presume that you will continue towards the Community.</p></>} actions={<ButtonLink href="/vocations#start-a-conversation">Start with a conversation</ButtonLink>} />

      <Section eyebrow="Experience the ordinary life" title="Encounter the life as it is lived" tone="paper" className="experience-layout">
        <Split>
        <CommunityPhoto subject="conversation" sizes="(max-width: 736px) 90vw, (max-width: 1024px) 632px, (max-width: 1280px) 42vw, 560px" />
        <div>
        <p className="lead">A Come and See is not meant to present a polished version of religious life.</p>
        <CardGrid columns={2}>
          <EditorialCard number="01" title="Prayer and Eucharist"><p>Join the brothers in silent and common prayer, the Eucharist and adoration.</p></EditorialCard>
          <EditorialCard number="02" title="Ordinary life"><p>Share meals, work, recreation and the responsibilities of the house.</p></EditorialCard>
          <EditorialCard number="03" title="Study and mission"><p>See how prayer, study and apostolic service belong together.</p></EditorialCard>
          <EditorialCard number="04" title="Conversation"><p>Ask direct questions, including about formation and the Community’s history.</p></EditorialCard>
        </CardGrid>
        </div>
        </Split>
        <Quote>The purpose is not to perform well as a possible candidate. It is to pay attention before Christ to what you are actually experiencing.</Quote>
      </Section>

      <Section eyebrow="Who it is for" title="A helpful next step in discernment" tone="ivory">
        <Split reverse>
        <CommunityPhoto subject="walking" />
        <Quote>For a man already asking a real question about religious life, time with the Community may be a helpful next step.</Quote>
        </Split>
      </Section>

      <Section eyebrow="When do Come and See retreats happen?" title="A present intention, not a fixed schedule" tone="blue">
        <p className="lead">The Community intends to organise a more structured Come and See retreat approximately once each year.</p>
        <p>Dates have not yet been fixed.</p>
        <p>You need not wait for a retreat to begin: contact Fr John to discuss a possible visit.</p>
      </Section>

      <Section eyebrow="Begin with a conversation" title="Start personally" tone="paper">
        <Split>
          <div className="split-copy">
            <p>Contact <strong>{vocationContact.name}, {vocationContact.role}</strong>.</p>
            <p><strong>Email:</strong> <a className="text-link" href={`mailto:${vocationContact.vocationEmail}`}>{vocationContact.vocationEmail}</a></p>
          </div>
          <div className="contact-panel">
            <h3>Christchurch · by arrangement</h3>
            <p>Begin with an informal conversation, locally or online.</p>
            <div className="actions"><ButtonLink href="/vocations#start-a-conversation">Start a conversation</ButtonLink></div>
          </div>
        </Split>
      </Section>
    </>
  );
}
