import type { Metadata } from "next";
import { Breadcrumbs, ButtonLink, CardGrid, EditorialCard, PageHero, Quote, ReviewNotice, Section, Split, TextLink } from "@/components/editorial";
import { EnquiryForm } from "@/components/enquiry-form";
import { CommunityPhoto } from "@/components/community-photo";
import { getFormDeliveryMode, vocationContact } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Vocations",
  description: "Discern a possible vocation as a Brother of Saint John freely, prayerfully and honestly.",
  path: "/vocations",
});

const formation = [
  ["Pre-novitiate", "Mutual discernment and preparation for entry into the novitiate."],
  ["Novitiate", "Learning the Community’s prayer, charism, fraternity and evangelical counsels."],
  ["Temporary profession", "Vows for a limited period, with continued study, common life and apostolic formation."],
  ["Perpetual profession", "After sufficient discernment, a definitive gift of self to Christ in the Community."],
] as const;

const vocationFaqs = [
  [
    "How do I know if God is calling me to religious life?",
    "You do not need to know immediately. Bring the question to prayer and spiritual accompaniment, and give yourself time to encounter the life.",
  ],
  [
    "What if I am unsure between marriage, priesthood and religious life?",
    "You do not need to resolve every possibility before speaking with us. An experienced spiritual director can help you listen freely to what God may be asking.",
  ],
  [
    "What are you looking for in someone discerning?",
    "A sincere desire to follow Christ, willingness to grow in truth and holiness, and openness to fraternity and mission. Formal admission involves further discernment and requirements discussed later.",
  ],
  [
    "Can I visit before making a commitment?",
    "Yes, by arrangement after an initial conversation. A visit can help you discern without committing you to enter the Community.",
  ],
  [
    "When will I know the practical formation arrangements?",
    "You will receive clear, current information before any formal decision about entering formation. Arrangements can develop with the needs of formation and the Community’s decisions.",
  ],
] as const;

export default function VocationsPage() {
  const mode = getFormDeliveryMode();
  return (
    <>
      <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "Vocations" }]} />
      <PageHero compact eyebrow="Vocations" title="Could Christ be calling you?" intro={<><p>You do not need to know the answer before you contact us.</p><p>Making contact is not an application or commitment. It is simply a first conversation.</p></>} actions={<><ButtonLink href="#start-a-conversation">Start a conversation</ButtonLink><TextLink href="#discernment">How discernment works</TextLink></>} />

      <Section eyebrow="A whole life given to Christ" title="Brother first" tone="paper">
        <Split>
        <CommunityPhoto subject="walking" />
        <div>
        <p>A Brother of Saint John follows Christ through consecration, prayer, fraternity, truth and mission. Religious profession makes him a brother; ordination, for those called by the Church, is a distinct ministry within that life.</p>
        <Quote>A non-ordained brother is fully a Brother of Saint John. He is not an unfinished priest.</Quote>
        <TextLink href="/our-life">Discover the vocation</TextLink>
        </div>
        </Split>
      </Section>

      <Section id="discernment" eyebrow="How do I discern?" title="Pray. Pay attention. Meet the life." tone="blue">
        <CardGrid columns={3}>
          <EditorialCard number="01" title="Pray"><p>Ask Christ how He is calling you. Stay close to the Eucharist, Scripture and the sacramental life of the Church.</p></EditorialCard>
          <EditorialCard number="02" title="Pay attention"><p>Notice the questions and desires that return. Bring them honestly to prayer and spiritual accompaniment.</p></EditorialCard>
          <EditorialCard number="03" title="Meet the life"><p>Meet the brothers, pray with them and see how they live.</p></EditorialCard>
        </CardGrid>
      </Section>

      <Section eyebrow="What happens if I contact you?" title="Begin with an informal conversation" tone="paper">
        <ol className="timeline">
          <li><h3>Send a simple enquiry</h3><p>Tell Fr John where you live and what has led you to ask about the vocation.</p></li>
          <li><h3>Talk with Fr John</h3><p>He replies and you begin an informal conversation: usually in person near Christchurch, or online from elsewhere in New Zealand or Oceania.</p></li>
          <li><h3>Get to know the brothers</h3><p>Further conversations, prayer, a meal or a visit to the priory may follow, by arrangement.</p></li>
          <li><h3>Experience a Come and See</h3><p>If helpful, you may be invited to spend longer with the brothers in their ordinary life.</p></li>
          <li><h3>Consider a later formal step</h3><p>Only through further mutual discernment might you and the Community consider a request to begin formation.</p></li>
        </ol>
      </Section>

      <Section eyebrow="Discernment accompaniment" title="Discernment should leave you free" tone="blue">
        <p>A brother may accompany you personally. We also encourage appropriate spiritual accompaniment outside the Community, with an experienced priest, religious or qualified lay spiritual director: the Community should not be the only voice in your discernment.</p>
        <p className="lead">Discovering that Christ calls you elsewhere is not a failed discernment.</p>
      </Section>

      <Section eyebrow="Experience, not application" title="Come and see" tone="ivory">
        <Split>
          <div className="split-copy">
            <p>Share prayer, meals, conversation and the ordinary rhythm of the priory. A Come and See gives you space to attend to what you are experiencing before Christ.</p>
          </div>
          <div className="contact-panel">
            <p className="eyebrow">Christchurch · by arrangement</p>
            <p>Dates and practical arrangements are discussed personally after an initial conversation.</p>
            <TextLink href="/vocations/come-and-see">What a Come and See involves</TextLink>
          </div>
        </Split>
      </Section>

      <Section eyebrow="Formation" title="Growing into the whole life" tone="paper">
        <p>Formation concerns the whole person: human, spiritual, intellectual, religious, communal and apostolic growth belong together. It is a gradual learning to live the vocation freely, maturely and faithfully.</p>
        <ol className="timeline formation-stages">
          {formation.map(([title, copy]) => <li key={title}><h3>{title}</h3><p>{copy}</p></li>)}
        </ol>
        <p>Religious profession is central. Ordination is discerned only for those called by the Church; it is not the destination of every brother. Formation continues throughout life.</p>
      </Section>

      <Section id="mission-at-home" eyebrow="New Zealand and Oceania" title="Formed for mission at home" tone="blue">
        <p className="lead">Our ordinary pastoral intention is to foster New Zealand vocations that take root and serve in New Zealand.</p>
        <p>Some formation may take place overseas, without presuming permanent departure from home. Religious obedience, the Community’s needs and a possible call to mission elsewhere still ask for missionary openness.</p>
        <p>Men elsewhere in Oceania are welcome to begin online, with openness to formation, community life and possible mission outside their home country.</p>
      </Section>

      <Section eyebrow="Honest discernment" title="Questions you should be able to ask" tone="ivory">
        <div className="faq-list">
          {vocationFaqs.map(([question, answer]) => (
            <details key={question}><summary>{question}</summary><div className="faq-answer"><p>{answer}</p></div></details>
          ))}
          <details><summary>Can I ask about the Community’s history and safeguarding?</summary><div className="faq-answer"><p>Yes. You have a right to ask directly about abuse by the founder and other members, institutional failures, reform and present reporting routes.</p><p><TextLink href="/our-story">Our history, truth and renewal</TextLink></p><p><TextLink href="/safeguarding">Safeguarding and reporting</TextLink></p></div></details>
        </div>
        <ReviewNotice>The detailed history material is review-gated. Safeguarding contacts remain directly available and do not depend on this vocation page.</ReviewNotice>
      </Section>

      <Section id="start-a-conversation" eyebrow="A first conversation" title="Begin with one honest conversation" tone="paper">
        <Split>
          <div className="split-copy">
            <p className="lead"><strong>{vocationContact.name}, {vocationContact.role}</strong></p>
            <p>Tell him where you are and what questions you are carrying. You do not need a polished vocation story or a decision already made.</p>
            <p><a className="text-link" href={`mailto:${vocationContact.vocationEmail}`}>{vocationContact.vocationEmail}</a></p>
          </div>
          <EnquiryForm kind="vocation" mode={mode} />
        </Split>
      </Section>
    </>
  );
}
