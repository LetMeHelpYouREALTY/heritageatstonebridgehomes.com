import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { InnerGuidePage } from "~/components/community/InnerGuidePage";
import { DEFAULT_OG_IMAGE } from "~/config/community";
import { CONTENT_LASTMOD, SITE_ORIGIN } from "~/config/schema";

const faqs = [
  {
    question: "Where are Heritage at Stonebridge articles?",
    answer: "Guides live on this site as full pages: amenities, buying, selling, and market reports. Call (702) 789-6561 if you need a current MLS sheet.",
  },
  {
    question: "Do these guides publish list prices?",
    answer: "No. List prices change with the MLS. Call (702) 789-6561 for homes on the market now.",
  },
] as const;

const sections = [
  {
    heading: "Heritage at Stonebridge amenities",
    answer: "The clubhouse at 930 Silverfir Court, Suite A holds pools, fitness, pickleball, and bocce. Visitors check in at the staffed gate. Clubhouse hours posted: 7:00 AM–7:00 PM daily.",
  },
  {
    heading: "Buying in Heritage at Stonebridge",
    answer: "Confirm the 55+ rule in the current HOA documents, then tour the house. Published plans list Cromwell, Stirling, and Evander. Call (702) 789-6561.",
  },
  {
    heading: "Selling in Heritage at Stonebridge",
    answer: "List price comes from sold homes inside this community, not a Las Vegas average. Call (702) 789-6561 to start that consult.",
  },
  {
    heading: "Market numbers",
    answer: "Median price and days on market stay unpublished until the MLS sheet is pulled for that date. Office: 930 Silverfir Court, Suite B, Las Vegas, NV 89138.",
  },
] as const;

const links = [
  { href: "/amenities/", label: "Heritage at Stonebridge amenities" },
  { href: "/buy-heritage-at-stonebridge/", label: "Buy in Heritage at Stonebridge" },
  { href: "/sell-heritage-at-stonebridge/", label: "Sell in Heritage at Stonebridge" },
  { href: "/market-reports/", label: "Heritage at Stonebridge market report" },
  { href: "/first-time-buyers/", label: "Buying guide for Heritage at Stonebridge" },
  { href: "/neighborhood-insights/", label: "Heritage at Stonebridge neighborhood facts" },
] as const;

export default component$(() => {
  return (
    <>
      <InnerGuidePage
        eyebrow="Guides · Summerlin West 89138"
        title="Heritage at Stonebridge guides"
        lede="Direct answers about buying, selling, amenities, and market numbers in this Summerlin West 55+ community. Call (702) 789-6561."
        faqs={faqs}
        sections={sections}
        links={links}
        showListings={true}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: "Heritage at Stonebridge Guides | Summerlin West 55+",
          url: `${SITE_ORIGIN}/blog/`,
          dateModified: CONTENT_LASTMOD,
          isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
        })}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Blog",
          name: "Heritage at Stonebridge guides",
          url: `${SITE_ORIGIN}/blog/`,
          dateModified: CONTENT_LASTMOD,
          publisher: { "@id": `${SITE_ORIGIN}/#localbusiness` },
        })}
      />
    </>
  );
});

export const head: DocumentHead = {
  title: "Heritage at Stonebridge Guides | Summerlin West 55+",
  meta: [
    {
      name: "description",
      content: "Guides for Heritage at Stonebridge in Summerlin West 89138: amenities, buying, selling, and market numbers. Call (702) 789-6561.",
    },
    { name: "robots", content: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" },
    { property: "og:title", content: "Heritage at Stonebridge Guides | Summerlin West 55+" },
    { property: "og:description", content: "Guides for Heritage at Stonebridge in Summerlin West 89138: amenities, buying, selling, and market numbers. Call (702) 789-6561." },
    { property: "og:image", content: DEFAULT_OG_IMAGE },
    { property: "og:type", content: "website" },
    { property: "og:url", content: `${SITE_ORIGIN}/blog/` },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: "Heritage at Stonebridge Guides | Summerlin West 55+" },
    { name: "twitter:description", content: "Guides for Heritage at Stonebridge in Summerlin West 89138: amenities, buying, selling, and market numbers. Call (702) 789-6561." },
  ],
  links: [{ rel: "canonical", href: `${SITE_ORIGIN}/blog/` }],
};
