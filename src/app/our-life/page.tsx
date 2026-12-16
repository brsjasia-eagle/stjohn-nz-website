import type { Metadata } from "next";
import { Breadcrumbs, ButtonLink, CardGrid, EditorialCard, PageHero, Quote, Section, Split, TextLink } from "@/components/editorial";
import { CommunityPhoto } from "@/components/community-photo";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Our Life",
  description: "Prayer, fraternity, consecration, study and mission in one religious life.",
  path: "/our-life",
});

const rhythm = ["Silent prayer and Lauds", "Mass and breakfast", "Study, work and community responsibilities", "Midday prayer and meal", "Apostolate or study", "Adoration and evening prayer", "Dinner, fraternity and recreation; Compline as appropriate"];

export default function OurLifePage() {
  return (
    <>
      <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "Our Life" }]} />
      <PageHero eyebrow="Our Life" title="A life given to Christ" intro={<p>A Brother of Saint John gives his life to Christ through consecration. Prayer, fraternity, the search for truth and apostolic mission form one life.</p>} actions={<ButtonLink href="/vocations">Come and see the life</ButtonLink>} />

      <Section eyebrow="A single vocation" title="One life, held together in Christ" tone="paper">
        <p className="lead">Prayer, fraternity, truth and mission sustain one another.</p>
        <CardGrid columns={4}>
          <EditorialCard number="01" title="Prayer"><p>Remaining with Christ in silence, Scripture and the Church’s prayer.</p></EditorialCard>
          <EditorialCard number="02" title="Fraternity"><p>Sharing meals, work, responsibility and rest.</p></EditorialCard>
          <EditorialCard number="03" title="Truth"><p>Learning to contemplate, discern and serve with understanding.</p></EditorialCard>
          <EditorialCard number="04" title="Mission"><p>Giving what we receive through preaching, teaching, accompaniment and service.</p></EditorialCard>
        </CardGrid>
      </Section>

      <Section eyebrow="Prayer and adoration" title="Remaining with Christ" tone="ivory">
        <Split>
          <CommunityPhoto subject="adoration" />
          <div className="split-copy">
            <p>Silent prayer, the Eucharist, adoration, the Liturgy of the Hours and Scripture are the source from which fraternity and mission grow.</p>
            <Quote>“Where do you live?” Jesus replied, “Come and see.”</Quote>
            <TextLink href="/in-new-zealand/pray-with-us">Pray with us by arrangement</TextLink>
          </div>
        </Split>
      </Section>

      <Section eyebrow="Common life" title="Fraternity is part of the vocation" tone="blue">
        <Split reverse>
          <CommunityPhoto subject="conversation" />
          <div className="split-copy">
            <p>We receive one another in meals, work, conversation and the sometimes demanding work of living truthfully together.</p>
            <p>Fraternity belongs to the vocation itself: a school of charity, learning to serve and to be served.</p>
          </div>
        </Split>
      </Section>

      <Section eyebrow="Chastity · Poverty · Obedience" title="A life consecrated through the vows" tone="paper">
        <p className="lead">Through public religious profession, a brother gives himself to Christ in chastity, poverty and obedience, within the Church and his fraternity.</p>
        <CardGrid columns={3}>
          <EditorialCard title="Chastity"><p>Celibacy for the Kingdom gives to Christ a brother’s capacity for marriage and family life. It calls for an undivided heart, mature friendship and respect for every person.</p></EditorialCard>
          <EditorialCard title="Poverty"><p>A brother shares material goods within the common life, seeking simplicity and working responsibly. He learns to place his security in God and become available to others.</p></EditorialCard>
          <EditorialCard title="Obedience"><p>A brother offers his freedom to God through prayer, truthful dialogue, the Community’s proper law and legitimate religious authority. Receiving a legitimate decision never removes personal responsibility.</p></EditorialCard>
        </CardGrid>
      </Section>

      <Section id="study" eyebrow="Why we study" title="Faith seeks understanding" tone="ivory">
        <Split>
        <CommunityPhoto subject="reading" />
        <div>
        <p>Love seeks understanding. Our proper law brings together philosophical, theological and mystical wisdom, in the horizon of St John Paul II’s <em>Fides et Ratio</em>.</p>
        <div className="wisdom-summary">
          <EditorialCard title="Philosophical wisdom"><p>Looking carefully at reality, the human person, freedom and the good.</p></EditorialCard>
          <EditorialCard title="Theological wisdom"><p>Seeking understanding in faith of Christ and what God has revealed.</p></EditorialCard>
          <EditorialCard title="Mystical wisdom"><p>Knowing God personally through prayer, contemplation and charity.</p></EditorialCard>
        </div>
        <p>Together, these wisdoms serve contemplation and an intelligent encounter with people and their questions.</p>
        </div>
        </Split>
      </Section>

      <Section id="saint-john" eyebrow="The beloved disciple" title="Following Christ with Saint John" tone="charcoal">
        <p>Saint John’s discipleship shapes our life: remaining in Christ’s friendship, seeking truth, living as brothers, standing with Him at the Cross, receiving Mary as John did, and bearing witness to the risen Lord. With John, contemplation opens into service.</p>
      </Section>

      <Section eyebrow="Brotherhood and priesthood" title="Brother first" tone="paper">
        <p className="lead">The Community of St. John is a clerical religious congregation. Many brothers are priests; some are not ordained.</p>
        <p>A man becomes a Brother of Saint John through religious profession. Ordination, for those called by the Church, is a distinct vocation and ministry lived within religious consecration and fraternity.</p>
        <Quote>A non-ordained brother is fully a Brother of Saint John. He is not an unfinished priest.</Quote>
      </Section>

      <Section eyebrow="Apostolic life" title="What is received is given" tone="blue">
        <p className="lead">Prayer, fraternity and study bear fruit in service.</p>
        <CardGrid columns={4}>
          <EditorialCard title="Preach"><p>Preaching, retreats, missions and proclamation of the Gospel.</p></EditorialCard>
          <EditorialCard title="Form"><p>Philosophy, theology and formation for Christian life and evangelisation.</p></EditorialCard>
          <EditorialCard title="Accompany"><p>Spiritual accompaniment, young adults and university ministry.</p></EditorialCard>
          <EditorialCard title="Serve"><p>Parish ministry, the sacraments and service entrusted by the local Church.</p></EditorialCard>
        </CardGrid>
        <div className="actions"><ButtonLink href="/in-new-zealand">See the mission in New Zealand</ButtonLink></div>
      </Section>

      <Section id="daily-rhythm" eyebrow="An ordinary day" title="A rhythm that returns to Christ" tone="ivory">
        <Split>
        <CommunityPhoto subject="walking" />
        <div>
        <ol className="timeline">
          {rhythm.map((item) => <li key={item}><h3>{item}</h3></li>)}
        </ol>
        <p className="small-note">The rhythm is regular but not rigid: apostolic responsibilities, parish ministry and community needs can change the shape of a day.</p>
        </div>
        </Split>
      </Section>

      <Section eyebrow="A practical next step" title="Come and see the life for yourself" tone="paper">
        <p className="lead">Meet the brothers, pray with them and see how they live.</p>
        <div className="actions"><ButtonLink href="/vocations">Explore a vocation</ButtonLink><TextLink href="/vocations#start-a-conversation">Start a conversation</TextLink></div>
      </Section>
    </>
  );
}
