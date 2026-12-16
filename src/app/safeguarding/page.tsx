import type { Metadata } from "next";
import { Breadcrumbs, PageHero, ReviewNotice, Section } from "@/components/editorial";
import { externalLinks } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Safeguarding and Reporting",
  description: "Immediate Police, Catholic and additional Community reporting routes for abuse or safeguarding concerns in New Zealand.",
  path: "/safeguarding",
  reviewGated: true,
});

export default function SafeguardingPage() {
  return (
    <>
      <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "Safeguarding" }]} />
      <PageHero
        compact
        eyebrow="Help and reporting"
        title="Safeguarding and reporting"
        intro={
          <>
            <p>If you need help, want to raise a concern, or want to report abuse or unsafe conduct, you can contact the routes below directly. You do not need to contact the Community first.</p>
            <div className="critical-actions">
              <article className="critical-card urgent">
                <h2>Immediate danger</h2>
                <p>Call New Zealand Police now.</p>
                <a href="tel:111">Call 111</a>
              </article>
              <article className="critical-card">
                <h2>Sexual abuse or misconduct</h2>
                <p>NOPS — National Office for Professional Standards</p>
                <p><a href="tel:0800114622">0800 114 622</a><br /><a href="mailto:prof.standards@nzcbc.org.nz">prof.standards@nzcbc.org.nz</a></p>
                <a href={externalLinks.nopsReport.url} rel="noreferrer">Open the NOPS report page</a>
              </article>
            </div>
            <ReviewNotice>Final explanatory wording remains subject to safeguarding review. The verified phone numbers, emails and routes are kept directly usable without JavaScript.</ReviewNotice>
          </>
        }
      />

      <Section eyebrow="Sexual abuse or misconduct involving clergy or religious" title="Contact NOPS or Police directly" tone="paper">
        <p className="lead">The National Office for Professional Standards (NOPS) is a national Catholic reporting route. You may also contact New Zealand Police directly. You do not need to contact the Community first.</p>
        <div className="contact-panel">
          <p><strong>Phone</strong><br /><a href="tel:0800114622">0800 114 622</a></p>
          <p><strong>Email</strong><br /><a href="mailto:prof.standards@nzcbc.org.nz">prof.standards@nzcbc.org.nz</a></p>
          <p><a className="text-link" href={externalLinks.nopsReport.url} rel="noreferrer">NOPS reporting information <span aria-hidden="true">↗</span></a></p>
        </div>
      </Section>

      <Section eyebrow="Civil reporting" title="You may report directly to Police" tone="ivory">
        <p>You do not need to contact NOPS, the Church or the Community before contacting New Zealand Police.</p>
        <div className="critical-actions">
          <article className="critical-card urgent"><h3>Emergency</h3><p><a href="tel:111">Call 111</a></p></article>
          <article className="critical-card"><h3>Non-emergency</h3><p><a href="tel:105">Call 105</a></p><a href={externalLinks.police105.url} rel="noreferrer">Use Police 105 online</a></article>
        </div>
      </Section>

      <Section eyebrow="Other safeguarding and Church complaints" title="Use the appropriate competent process" tone="paper">
        <p>A safeguarding concern involving a child, young person or adult at risk may use the current diocesan safeguarding process and civil authorities where required.</p>
        <p>A non-sexual complaint concerning a priest or religious belongs to the appropriate diocesan complaints process.</p>
        <ReviewNotice>No approved current diocesan safeguarding or complaints destination was found in the repository. Its link and final routing wording remain omitted until verified.</ReviewNotice>
      </Section>

      <Section eyebrow="Local help in Christchurch" title="Help understanding the available pathways" tone="ivory">
        <p>A local support contact can help someone understand the available pathways. Speaking with someone locally does not replace your right to contact Police, NOPS or another competent authority directly.</p>
        <ReviewNotice>The local contact’s name, title and contact details remain omitted until they are verified and approved.</ReviewNotice>
      </Section>

      <Section eyebrow="Matters involving a brother" title="SOS Abuse Unit" tone="blue">
        <p>The Brothers of Saint John SOS Abuse Unit is an additional international Community route for concerns involving a Brother of Saint John. It does not replace Police, NOPS or another competent process.</p>
        <p>Current official information says the unit is composed mainly of people external to the Congregation and chaired by a magistrate. This site does not describe it as fully independent.</p>
        <p><a href="mailto:sos.abus@stjean.com">sos.abus@stjean.com</a></p>
        <a className="button-link" href={externalLinks.sosAbuse.url} rel="noreferrer">Official SOS Abuse page</a>
      </Section>

      <Section eyebrow="What safeguarding means here" title="Dignity, boundaries, safe practice and response" tone="paper">
        <p>Safeguarding includes clear communication, safe practice, response, monitoring, formation and training. Current Community reform and prevention work is ongoing.</p>
        <p>This page does not promise confidentiality beyond what competent review can confirm, does not claim reform is complete, and hosts no Community abuse-reporting form.</p>
      </Section>

      <Section eyebrow="If you are unsure" title="You do not need to choose perfectly before asking for help" tone="ivory">
        <div className="contact-panel pathway-summary">
          <p><strong>Immediate danger:</strong> call Police on <a href="tel:111">111</a>.</p>
          <p><strong>Police non-emergency:</strong> call <a href="tel:105">105</a>.</p>
          <p><strong>Sexual abuse or misconduct involving clergy or religious:</strong> contact NOPS on <a href="tel:0800114622">0800 114 622</a>, email <a href="mailto:prof.standards@nzcbc.org.nz">prof.standards@nzcbc.org.nz</a>, and/or contact Police.</p>
          <p><strong>Other safeguarding or Church complaints:</strong> use the appropriate diocesan process when its current route is confirmed; civil authorities remain available where required.</p>
          <p><strong>A matter involving a Brother of Saint John:</strong> the SOS Abuse Unit is additionally available.</p>
        </div>
      </Section>
    </>
  );
}
