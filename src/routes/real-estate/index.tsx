import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { BreadcrumbNav } from "~/components/community/BreadcrumbNav";
import { CampaignHero } from "~/components/community/CampaignHero";
import { ContactStrip } from "~/components/community/ContactStrip";
import { RealScoutAdvancedSearch } from "~/components/real-estate/RealScoutAdvancedSearch";
import { RealScoutHomeValue } from "~/components/real-estate/RealScoutHomeValue";
import { RealScoutOfficeListingsWidget } from "~/components/real-estate/RealScoutOfficeListingsWidget";
import { RealScoutSimpleSearch } from "~/components/real-estate/RealScoutSimpleSearch";
import { RealScoutStickyWidget } from "~/components/real-estate/RealScoutStickyWidget";
import { business } from "~/config/business";
import { DEFAULT_OG_IMAGE, REALSCOUT_AGENT_ID, breadcrumbJsonLd } from "~/config/community";
import { CONTENT_LASTMOD, SITE_ORIGIN, pageUrl } from "~/config/schema";

const crumbScript = breadcrumbJsonLd([
  { name: "Heritage at Stonebridge homes", item: `${SITE_ORIGIN}/` },
  { name: "Search Heritage at Stonebridge listings", item: pageUrl("/real-estate") },
]);

export default component$(() => {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={crumbScript} />
      <BreadcrumbNav current="Search Heritage at Stonebridge listings" />
      <CampaignHero
        eyebrow="RealScout search · Summerlin West 89138"
        title="Search Heritage at Stonebridge listings"
        lede="Live MLS search, home-value tools, and office listings. Prices change. Call (702) 789-6561."
      >
        <a href={business.telephoneHref}>Call {business.telephoneDisplay}</a>
        <a href="/homes-for-sale-stonebridge-summerlin/">Homes for sale</a>
      </CampaignHero>

      <section class="bg-white py-16">
        <div class="lux-wrap grid gap-8 md:grid-cols-2">
          <div class="border border-hsb-border p-6">
            <h2 class="font-display text-2xl text-hsb-dark">Quick property search</h2>
            <RealScoutSimpleSearch agentEncodedId={REALSCOUT_AGENT_ID} />
          </div>
          <div class="border border-hsb-border p-6">
            <h2 class="font-display text-2xl text-hsb-dark">Advanced search</h2>
            <RealScoutAdvancedSearch agentEncodedId={REALSCOUT_AGENT_ID} />
          </div>
        </div>
      </section>

      <section class="bg-hsb-cream py-16">
        <div class="lux-wrap border border-hsb-border bg-white p-6">
          <h2 class="font-display text-2xl text-hsb-dark">Home value</h2>
          <p class="mt-2 text-hsb-text">
            RealScout estimates change with the MLS. Call {business.telephoneDisplay} for a
            pricing consult dated today.
          </p>
          <RealScoutHomeValue agentEncodedId={REALSCOUT_AGENT_ID} />
        </div>
      </section>

      <section class="bg-white py-16">
        <div class="lux-wrap border border-hsb-border p-6">
          <h2 class="font-display text-2xl text-hsb-dark">Current listings</h2>
          <RealScoutOfficeListingsWidget
            agentEncodedId={REALSCOUT_AGENT_ID}
            sortOrder="STATUS_AND_SIGNIFICANT_CHANGE"
            listingStatus="For Sale"
            propertyTypes="SFR,MF"
          />
        </div>
      </section>

      <ContactStrip />

      <RealScoutStickyWidget
        agentEncodedId={REALSCOUT_AGENT_ID}
        title="Heritage listings"
        subtitle={`Call ${business.telephoneDisplay}`}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: "Search Heritage at Stonebridge listings",
          url: pageUrl("/real-estate"),
          dateModified: CONTENT_LASTMOD,
          isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
        })}
      />
    </>
  );
});

export const head: DocumentHead = {
  title: "Search Heritage at Stonebridge Listings | RealScout | Dr. Jan Duffy",
  meta: [
    {
      name: "description",
      content:
        "Search Heritage at Stonebridge and Las Vegas listings with RealScout. Call (702) 789-6561. Office: Crossbridge Dr, Las Vegas, NV 89138.",
    },
    { name: "robots", content: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" },
    { property: "og:title", content: "Search Heritage at Stonebridge Listings | RealScout" },
    {
      property: "og:description",
      content: "Search Heritage at Stonebridge listings with RealScout. Call (702) 789-6561.",
    },
    { property: "og:image", content: DEFAULT_OG_IMAGE },
    { property: "og:type", content: "website" },
    { property: "og:url", content: `${SITE_ORIGIN}/real-estate/` },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: "Search Heritage at Stonebridge Listings | RealScout" },
    { name: "twitter:description", content: "Search Heritage at Stonebridge listings with RealScout. Call (702) 789-6561." },
  ],
  links: [{ rel: "canonical", href: `${SITE_ORIGIN}/real-estate/` }],
};
