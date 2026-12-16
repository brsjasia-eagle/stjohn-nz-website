import type { Metadata } from "next";
import { ButtonLink, CardGrid, EditorialCard, PageHero, Quote, ReviewNotice, Section, Split, TextLink } from "@/components/editorial";
import { CommunityPhoto } from "@/components/community-photo";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Come and see",
  description: "A Catholic religious community of brothers living prayer, fraternity, study and mission in New Zealand.",
  path: "/",
});

const rhythm = ["Silent prayer, Lauds and Mass", "Study, work and mission", "Meals and fraternity", "Adoration and evening prayer"] as const;

export default function Home() {
  return (
    <>
      <PageHero
        eyebrow="Community of St. John · New Zealand"
        title="Come and see."
        media={<CommunityPhoto subject="conversation" eager sizes="(max-width: 736px) 90vw, (max-width: 1024px) 30vw, 38vw" />}
        intro={
          <>
            <p>Following Christ in the footsteps of <b>Saint John, the beloved disciple, </b>
            we are a community in New Zealand of Catholic brothers and priests seeking to live this vocation through <b>prayer</b>, <b>fraternity</b>, <b>study</b> and <b>mission</b>. 
           </p>
            
          </>
        }
        actions={<><ButtonLink href="/our-life">Explore our life</ButtonLink><TextLink href="/vocations">Could Christ be calling you?</TextLink></>}
      />

      <Section eyebrow="Prayer · Fraternity · Truth · Mission" title="One life, held together in Christ" tone="paper">
        <p className="lead">Prayer, fraternity, truth and mission belong together in one life consecrated to Christ.</p>
        <CardGrid columns={4}>
          <EditorialCard number="01" title="Prayer"><p>Silent prayer, the Eucharist and Scripture draw us to Christ.</p></EditorialCard>
          <EditorialCard number="02" title="Fraternity"><p>We share meals, work, responsibility and the ordinary demands of life together.</p></EditorialCard>
          <EditorialCard number="03" title="Truth"><p>We seek understanding through philosophy and theology.</p></EditorialCard>
          <EditorialCard number="04" title="Mission"><p>What we receive in prayer, we give in service.</p></EditorialCard>
        </CardGrid>
        <div className="actions"><TextLink href="/our-life">Discover the whole life</TextLink></div>
      </Section>

      <Section eyebrow="The beloved disciple" tone="ivory">
        <Split>
          <CommunityPhoto subject="adoration" />
          <div className="split-copy">
            <h2>Following Christ with Saint John</h2>
            <p>Saint John heard the witness to Jesus, followed Him, and asked, “Where do you live?” Jesus replied, “Come and see.”</p>
            <p>With John, we learn to remain in Christ’s friendship and bear witness to Him.</p>
            <TextLink href="/our-life#saint-john">Following the beloved disciple</TextLink>
          </div>
        </Split>
      </Section>

      <Section eyebrow="At Stella Maris Priory" title="Real brothers. A real rhythm of life." tone="blue">
        <Split>
          <div className="split-copy">
            <p className="lead">Prayer, work and the common table shape our days at Stella Maris Priory. The rhythm is regular but not rigid.</p>
            <div className="actions"><ButtonLink href="/in-new-zealand/meet-the-brothers">Meet the brothers</ButtonLink><TextLink href="/in-new-zealand/pray-with-us">Pray with us</TextLink></div>
          </div>
          <div><ul className="rhythm-summary">{rhythm.map((title) => <li key={title}>{title}</li>)}</ul><TextLink href="/our-life#daily-rhythm">An ordinary day</TextLink></div>
        </Split>
      </Section>

      <Section eyebrow="The three wisdoms" title="Faith is not afraid of questions." tone="paper">
        <Split>
        <CommunityPhoto subject="reading" />
        <div>
        <p className="lead">We study so that truth can serve contemplation, people and mission.</p>
        <div className="wisdom-summary">
          <EditorialCard title="Philosophical"><p>Seeking truth about reality and the human person.</p></EditorialCard>
          <EditorialCard title="Theological"><p>Seeking understanding of what God reveals.</p></EditorialCard>
          <EditorialCard title="Mystical"><p>Knowing God through prayer and charity.</p></EditorialCard>
        </div>
        <div className="actions"><TextLink href="/our-life#study">Why we study</TextLink></div>
        </div>
        </Split>
      </Section>

      <Section eyebrow="Mission in New Zealand" title="Rooted here. Sent for others." tone="ivory">
        <p className="lead">From our home in Christchurch, we serve the local Church through preaching, formation, accompaniment and parish ministry.</p>
        <CardGrid columns={4}>
          <EditorialCard title="Preach"><p>Preaching, retreats and missions.</p></EditorialCard>
          <EditorialCard title="Form"><p>Formation for Christian life.</p></EditorialCard>
          <EditorialCard title="Accompany"><p>Spiritual accompaniment and university ministry.</p></EditorialCard>
          <EditorialCard title="Serve"><p>Parish ministry and the sacraments.</p></EditorialCard>
        </CardGrid>
        <div className="actions"><TextLink href="/in-new-zealand">Our mission in New Zealand</TextLink></div>
      </Section>

      <Section eyebrow="Truth and renewal" title="A history we do not hide" tone="charcoal" className="history-section">
        <ReviewNotice>This sensitive public wording remains subject to safeguarding, ecclesiastical and legal review. It is included only in this unindexed sandbox build.</ReviewNotice>
        <div className="history-body">
          <p className="lead">Our history includes abuse and serious institutional failures.</p>
          <div className="history-detail">
            <p>Our founder, Fr Marie-Dominique Philippe, committed serious sexual and spiritual abuse. Other members of the Community also committed abuse, and the Community has acknowledged failures in its institutions and formation that contributed to harm.</p>
            <p>Anyone considering our Community has a right to know this history, the harm suffered by victims, what has been acknowledged, and the reforms that continue today.</p>
            <p>Reform does not erase the past, and we do not claim that it is complete.</p>
            <div className="actions"><ButtonLink href="/our-story">Our history, truth and renewal</ButtonLink><TextLink href="/safeguarding">Safeguarding and reporting</TextLink></div>
          </div>
        </div>
      </Section>

      <Section eyebrow="Vocations" title="Could Christ be calling you?" tone="paper" className="vocation-cta">
        <Split>
          <div className="split-copy">
            <Quote>You do not need to know the answer before you contact us.</Quote>
          </div>
          <div className="split-copy">
            <p>Begin with an informal conversation and room for honest questions.</p>
            <p>Meet us in Christchurch, or begin online from elsewhere in New Zealand or Oceania.</p>
            <div className="actions"><ButtonLink href="/vocations#start-a-conversation">Start a conversation</ButtonLink><TextLink href="/vocations#discernment">How discernment works</TextLink></div>
          </div>
        </Split>
      </Section>
    </>
  );
}
