import type { Metadata } from "next";
import { Breadcrumbs, CardGrid, EditorialCard, PageHero, Section, Split, TextLink } from "@/components/editorial";
import { EnquiryForm } from "@/components/enquiry-form";
import { externalLinks, getFormDeliveryMode, siteConfig, vocationContact } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({ title: "Contact", description: "Contact the Community, begin a vocation conversation or arrange a visit in Christchurch.", path: "/contact" });

export default function ContactPage() {
  const mode = getFormDeliveryMode();
  return (
    <>
      <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "Contact" }]} />
      <PageHero compact eyebrow="Contact" title="Get in touch" intro={<p>Choose the right doorway for your enquiry. Keep personal enquiries personal, and never disclose something sensitive through the wrong route.</p>} />
      <Section eyebrow="Choose the right contact" title="Four clear doorways" tone="paper">
        <CardGrid columns={4}>
          <EditorialCard title="General Community"><p>Questions about the brothers, invitations, retreats, speaking or another Community matter.</p><TextLink href="#general-enquiry">Use the general form</TextLink></EditorialCard>
          <EditorialCard title="Vocations"><p>A personal conversation with {vocationContact.name}, {vocationContact.role}, about discerning religious life.</p><TextLink href="/vocations#start-a-conversation">Start a conversation</TextLink></EditorialCard>
          <EditorialCard title="Pray or visit"><p>Visits and designated prayer times are by prior arrangement.</p><TextLink href="/in-new-zealand/pray-with-us">Plan a visit</TextLink></EditorialCard>
          <EditorialCard title="Safeguarding"><p>Abuse, safeguarding or someone’s immediate safety must use the dedicated reporting routes.</p><TextLink href="/safeguarding">Safeguarding and reporting</TextLink></EditorialCard>
        </CardGrid>
      </Section>
      <Section id="general-enquiry" eyebrow="General enquiry" title="Send a short message" tone="ivory">
        <Split>
          <div className="split-copy">
            <p>Use this form for general Community questions, or to invite a brother to preach, teach, give a retreat, speak to a group or discuss another apostolic request.</p>
            <p><strong>For safeguarding concerns or reports of abuse, use our Safeguarding and Reporting page rather than this form.</strong></p>
          </div>
          <EnquiryForm kind="general" mode={mode} />
        </Split>
      </Section>
      <Section eyebrow="Stella Maris Priory" title="Our religious home in Christchurch" tone="paper">
        <div className="contact-panel">
          <address>{siteConfig.address.lines.map((line) => <span key={line}>{line}</span>)}</address>
          <p>The priory is the brothers’ religious home, not a public office. Visits are by prior arrangement.</p>
        </div>
      </Section>
      <Section eyebrow="Parish matters" title="Looking for Holy Family Parish?" tone="blue">
        <p>The brothers serve at Holy Family Parish, but Mass times, sacraments, parish groups, bookings and other parish matters are handled through the parish website.</p>
        <a className="button-link" href={externalLinks.holyFamily.url} rel="noreferrer">Visit Holy Family Parish</a>
      </Section>
      <Section eyebrow="Beyond New Zealand" title="International Community" tone="ivory">
        <p>For the Community outside New Zealand, visit the official international site.</p>
        <a className="text-link" href={externalLinks.international.url} rel="noreferrer">International Community <span aria-hidden="true">↗</span></a>
      </Section>
    </>
  );
}
