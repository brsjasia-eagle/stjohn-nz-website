import type { Metadata } from "next";
import { Breadcrumbs, PageHero, ReviewNotice, Section } from "@/components/editorial";
import { vocationContact } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({ title: "Privacy", description: "How enquiry information is minimised and handled by the Community of St. John New Zealand website.", path: "/privacy", reviewGated: true });

export default function PrivacyPage() {
  return (
    <>
      <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "Privacy" }]} />
      <PageHero compact eyebrow="Privacy" title="Privacy" intro={<><p>This website is designed to collect only the information reasonably needed to respond to an enquiry.</p><ReviewNotice>This is an implementation-status page, not a final public privacy policy. The responsible entity, privacy contact and approved email-retention rule are launch blockers and remain omitted.</ReviewNotice></>} />
      <Section eyebrow="Information you give us" title="Only the approved form fields" tone="paper">
        <p><strong>General enquiries:</strong> name, email, subject and a short message.</p>
        <p><strong>Vocation enquiries:</strong> name, email, location and a short message.</p>
        <p>The forms do not ask for health, psychological, sexual-history, formation-evaluation, safeguarding-case or public screening information.</p>
      </Section>
      <Section eyebrow="Purpose and recipients" title="Responding to the enquiry you chose to make" tone="ivory">
        <p>Messages are intended to be delivered to {vocationContact.name} through the Community’s configured email system for the purpose of responding. No marketing reuse, subscriber-list creation or unrelated secondary use is enabled.</p>
      </Section>
      <Section eyebrow="Storage and retention" title="No intentional website database" tone="paper">
        <p>Form submissions are not intentionally retained in this website’s own CMS or database after transmission.</p>
        <p>This does not mean that a delivered message disappears. Messages may remain in the receiving email system.</p>
        <ReviewNotice>An approved organisational retention and handling rule has not yet been supplied.</ReviewNotice>
      </Section>
      <Section eyebrow="Safeguarding information" title="Use the dedicated reporting routes" tone="charcoal">
        <p>General and vocation forms should not be used to report abuse or safeguarding concerns. The Safeguarding and Reporting page provides direct routes including NOPS and New Zealand Police.</p>
        <a className="button-link" href="/safeguarding">Safeguarding and reporting</a>
      </Section>
      <Section eyebrow="Cookies, security logs and analytics" title="Minimal by default" tone="paper">
        <p>Analytics, advertising trackers, behavioural profiling, session replay and vocation-form conversion tracking are disabled. The application does not add a marketing cookie system.</p>
        <p>Ordinary hosting and security logs may exist as operationally required. Application code is designed not to log submitted message bodies. Final hosting and processor wording requires privacy review.</p>
      </Section>
      <Section eyebrow="External websites" title="Other sites have their own practices" tone="ivory">
        <p>Holy Family Parish, Catholic safeguarding services, New Zealand Police and the international Community operate their own websites and privacy practices.</p>
      </Section>
      <Section eyebrow="Access, correction and contact" title="Final wording cannot yet be published" tone="paper">
        <ReviewNotice>Plain-language access and correction wording under New Zealand privacy law, the responsible entity, privacy contact and last-updated statement must be approved before public launch.</ReviewNotice>
      </Section>
    </>
  );
}
