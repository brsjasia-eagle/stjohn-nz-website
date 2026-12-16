import type { Metadata } from "next";
import { Breadcrumbs, ButtonLink, PageHero, ReviewNotice, Section } from "@/components/editorial";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({ title: "Donate", description: "Donation information for the Community of St. John New Zealand.", path: "/donate", reviewGated: true });

export default function DonatePage() {
  return (
    <>
      <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "Donate" }]} />
      <PageHero compact eyebrow="Donate" title="Support our life and mission" intro={<><p>Donations help support the life and mission of the brothers in New Zealand.</p><ReviewNotice>Donations are not enabled in this sandbox. No account name, bank number, reference instruction or tax-credit claim has been supplied and approved.</ReviewNotice></>} />
      <Section eyebrow="Bank transfer" title="Financial details awaiting approval" tone="paper">
        <p>The intended model is a simple direct bank transfer, without a fundraising counter, donor tier or pressure mechanism.</p>
        <ReviewNotice>The legal account name, bank account number and any transfer reference instruction must be supplied and checked before donations can be enabled.</ReviewNotice>
      </Section>
      <Section eyebrow="Receipts" title="No tax claim without verification" tone="ivory">
        <p>No tax-deductibility or New Zealand donation-tax-credit claim is made.</p>
        <ReviewNotice>The receiving legal entity and its approved-donee status must be verified before any such claim can be published.</ReviewNotice>
      </Section>
      <Section eyebrow="Questions" title="Contact the Community" tone="blue">
        <p>When donation details are approved, questions will route through the general Community contact form.</p>
        <ButtonLink href="/contact#general-enquiry">General contact</ButtonLink>
      </Section>
    </>
  );
}
