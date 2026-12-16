import type { Metadata } from "next";
import { Breadcrumbs, ButtonLink, PageHero, ReviewNotice, Section, Split, TextLink } from "@/components/editorial";
import { externalLinks } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Our Story",
  description: "The Community’s history, abuse and institutional failures, truth-telling and continuing reform.",
  path: "/our-story",
  reviewGated: true,
});

const milestones = [
  ["1975", "The Community was founded on 8 December after beginnings among students at Fribourg."],
  ["2010", "The Christchurch foundation began in New Zealand."],
  ["2013", "The General Chapter was formally told of abuse by the founder; abuse by brothers was also brought to the Chapter."],
  ["2019", "The General Chapter addressed systemic dimensions, stated that the founder could no longer be normative for the charism, and commissioned an interdisciplinary investigation."],
  ["2022", "A current charism text was adopted independently of the founder, the founder’s Rule of Life ceased to be a reference, and a renewed formation framework was established."],
  ["2023", "To Understand and to Heal was published after the interdisciplinary investigation."],
  ["2025", "The General Chapter launched a renewal of the Community’s Constitutions to integrate lessons learned, strengthen identity and governance, and root the future in truth, accountability and a healthy understanding of the charism."],
  ["Today", "Safeguarding, reform and prevention work continue. The Community does not claim that reform is complete."],
] as const;

export default function OurStoryPage() {
  return (
    <>
      <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "Our Story" }]} />
      <PageHero compact eyebrow="History, truth and renewal" title="A history we do not hide" intro={<><p>The Brothers of Saint John have a rich spiritual heritage that has helped many people grow in their faith. At the same time, our history includes abuse, failures within our institutions, and deep suffering experienced by victims.</p><p>Anyone considering our Community has the right to know this history.</p><p>We are committed to listening, safeguarding and ongoing reform.</p><ReviewNotice>This page is locked against indexing and public launch until safeguarding, ecclesiastical and legal review is complete.</ReviewNotice></>} />

      <Section eyebrow="Beginnings" title="A small beginning in Fribourg" tone="paper">
        <p className="lead">Official Community history dates the foundation to 8 December 1975, following beginnings among students at Fribourg and a retreat at Lérins.</p>
        <p>Fr Marie-Dominique Philippe served as founder and Prior General until 2001. The Community later developed priories and missions in different countries, including a Christchurch foundation in 2010.</p>
      </Section>

      <Section eyebrow="Abuse and institutional failure" title="Our history includes abuse and serious institutional failures" tone="charcoal">
        <p className="lead">Our founder, Fr Marie-Dominique Philippe, committed serious sexual and spiritual abuse.</p>
        <p>Other members of the Community also committed abuse. Weaknesses in culture, governance and formation contributed to situations in which people were harmed.</p>
        <p>We acknowledge the suffering of victims and the lasting impact of that harm.</p>
        <p>Reforms matter, but they do not erase abuse or restore what victims lost. The Community does not treat reform as complete.</p>
        <div className="actions"><ButtonLink href="/our-story/our-founder">Our founder, his abuse and the Community today</ButtonLink></div>
      </Section>

      <Section eyebrow="Victims and truth-telling" title="Listening changed what the Community understood" tone="paper">
        <p className="lead">The Community did not arrive at a fuller understanding of the abuse through internal reflection alone.</p>
        <p>Victims came forward with courage and perseverance. Their testimony helped reveal both individual abuse and weaknesses in the Community’s culture, governance, formation and handling of complaints.</p>
        <p>The Community is grateful to those who spoke up, often at great personal cost. Personal testimony is not reproduced without consent.</p>
      </Section>

      <Section eyebrow="A supporting chronology" title="Turning points in a continuing process" tone="ivory">
        <ol className="timeline">
          {milestones.map(([year, copy]) => <li key={year}><h3>{year}</h3><p>{copy}</p></li>)}
        </ol>
      </Section>

      <Section eyebrow="The 2023 report" title="To Understand and to Heal" tone="blue">
        <Split>
          <div className="split-copy">
            <p className="lead">The report was published on 26 June 2023 after an interdisciplinary investigation mandated by the 2019 General Chapter.</p>
          </div>
          <div className="contact-panel">
            <h3>Official report release and access</h3>
            <a className="text-link" href={externalLinks.understandAndHeal.url} rel="noreferrer">Read <em>To Understand and to Heal</em> <span aria-hidden="true">↗</span></a>
          </div>
        </Split>
      </Section>

      <Section eyebrow="Present action" title="Reform has to be visible in the way a community lives" tone="paper">
        <p>Continuing reform concerns formation, spiritual accompaniment and authority, governance, safeguarding, listening and the handling of allegations.</p>
        <ReviewNotice>The Community does not claim that every planned measure has been completed everywhere. Final public wording and current-status claims remain subject to safeguarding, ecclesiastical and legal review.</ReviewNotice>
      </Section>

      <Section eyebrow="Help now" title="Safeguarding and reporting are separate" tone="charcoal">
        <p>You can seek help or report a concern directly through the dedicated Safeguarding and Reporting page.</p>
        <div className="actions"><ButtonLink href="/safeguarding">Safeguarding and reporting</ButtonLink><TextLink href="/contact">General contact</TextLink></div>
      </Section>
    </>
  );
}
