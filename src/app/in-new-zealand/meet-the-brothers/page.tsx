import type { Metadata } from "next";
import { Breadcrumbs, ButtonLink, CardGrid, EditorialCard, MediaPlaceholder, PageHero, Quote, ReviewNotice, Section, TextLink } from "@/components/editorial";
import { brotherProfiles, siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({ title: "Meet the Brothers", description: "Meet brothers living the Community of St. John vocation in Christchurch.", path: "/in-new-zealand/meet-the-brothers" });

const frJohn = brotherProfiles[0];
const pendingProfiles = brotherProfiles.slice(1);

export default function MeetTheBrothersPage() {
  const showProofProfile = frJohn.enabled && siteConfig.reviewMode;

  return (
    <>
      <Breadcrumbs items={[{ href: "/", label: "Home" }, { href: "/in-new-zealand", label: "In New Zealand" }, { label: "Meet the Brothers" }]} />
      <PageHero compact eyebrow="In New Zealand" title="Meet the brothers" intro={<p>Meet brothers living this vocation in Christchurch, through their own stories.</p>} />

      {showProofProfile ? (
        <Section eyebrow="Meet a brother" title={frJohn.displayName} tone="paper" className="brother-profile">
          <ReviewNotice>Fr John’s revised first-person profile is included in this unindexed Preview for his final production approval. Approved photography, consent, crop and alt text also remain outstanding.</ReviewNotice>
          <div className="brother-profile-grid">
            <MediaPlaceholder label={`${frJohn.displayName} portrait`} />
            <article className="brother-profile-copy" aria-labelledby="fr-john-role">
              <h3 id="fr-john-role">{frJohn.roles.join(" · ")}</h3>
              {frJohn.profile.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              <div className="profile-scripture">
                <p className="eyebrow">Favourite Scripture</p>
                <Quote citation={frJohn.favouriteScripture.citation}>“{frJohn.favouriteScripture.quote}”</Quote>
              </div>
            </article>
          </div>
        </Section>
      ) : (
        <Section eyebrow="Profile awaiting approval" title={frJohn.displayName} tone="paper">
          <ReviewNotice>Fr John’s revised profile remains unavailable outside the unindexed proof environment until his final production approval is recorded.</ReviewNotice>
        </Section>
      )}

      <Section eyebrow="Further profiles in preparation" title="Two more voices, individually approved" tone="ivory">
        <ReviewNotice>Fr Sean Mary’s and Fr Michael Therese’s stories and portraits remain unpublished until interview, editing, photography consent and each brother’s personal approval are complete.</ReviewNotice>
        <CardGrid columns={2}>
          {pendingProfiles.map((profile) => (
            <EditorialCard key={profile.displayName} title={profile.displayName}><p>Profile in preparation.</p></EditorialCard>
          ))}
        </CardGrid>
      </Section>

      <Section eyebrow="The life they share" title="More than individual profiles" tone="blue">
        <p className="lead">Each brother’s story is personal, but the vocation is lived within a wider fraternity.</p>
        <ReviewNotice>An approved community photograph is still needed. It must not imply that the featured brothers are the entire current community.</ReviewNotice>
        <div className="actions"><ButtonLink href="/our-life">Discover our life</ButtonLink><TextLink href="/in-new-zealand/pray-with-us">Pray with us</TextLink><TextLink href="/vocations#start-a-conversation">Start a vocation conversation</TextLink></div>
      </Section>
    </>
  );
}
