import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { InnerGuidePage } from "~/components/community/InnerGuidePage";
import { DEFAULT_OG_IMAGE } from "~/config/community";
import { CONTENT_LASTMOD, SITE_ORIGIN } from "~/config/schema";

const faqs = [
  {
    question: "What will my home list for?",
    answer: "UNKNOWN until the Heritage sales are pulled. Call (702) 789-6561 to start that consult.",
  },
  {
    question: "Who is the listing agent?",
    answer: "Dr. Jan Duffy, REALTOR®, licensed since 2008. Phone (702) 789-6561. Office: 930 Silverfir Court, Suite B, Las Vegas, NV 89138.",
  },
] as const;

const sections = [
  {
    heading: "How is the list price set?",
    answer: "Dr. Jan Duffy does not quote a list price until the Heritage at Stonebridge sales are pulled. The price comes from this community, not a Las Vegas average.",
  },
  {
    heading: "How do buyers get through the gate?",
    answer: "The community uses QuickPass for visitor access. Guests can be pre-registered, and temporary gate codes can be issued for showings.",
  },
  {
    heading: "Where are the HOA documents?",
    answer: "Owners use Connect for community updates, meeting minutes, financials, and governing documents. The clubhouse is at 930 Silverfir Court, Suite A.",
  },
] as const;

const links = [
  { href: "/sell-heritage-at-stonebridge/", label: "Sell in Heritage" },
  { href: "/market-reports/", label: "Market report" },
  { href: "/contact/", label: "Contact" },
] as const;

export default component$(() => {
  return (
    <>
      <InnerGuidePage
        eyebrow="Seller guide · Heritage"
        title="Selling a home in Heritage at Stonebridge"
        lede="List price comes from sold homes inside this community. Call (702) 789-6561. No invented list price."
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
          name: "Selling a Home in Heritage at Stonebridge | Dr. Jan Duffy",
          url: `${SITE_ORIGIN}/home-selling-guide/`,
          dateModified: CONTENT_LASTMOD,
          isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
        })}
      />
    </>
  );
});

export const head: DocumentHead = {
  title: "Selling a Home in Heritage at Stonebridge | Dr. Jan Duffy",
  meta: [
    {
      name: "description",
      content: "How to sell a Heritage at Stonebridge home: comps, HOA file, and staffed-gate showings. Call (702) 789-6561.",
    },
    { name: "robots", content: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" },
    { property: "og:title", content: "Selling a Home in Heritage at Stonebridge | Dr. Jan Duffy" },
    { property: "og:description", content: "How to sell a Heritage at Stonebridge home: comps, HOA file, and staffed-gate showings. Call (702) 789-6561." },
    { property: "og:image", content: DEFAULT_OG_IMAGE },
    { property: "og:type", content: "website" },
    { property: "og:url", content: `${SITE_ORIGIN}/home-selling-guide/` },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: "Selling a Home in Heritage at Stonebridge | Dr. Jan Duffy" },
    { name: "twitter:description", content: "How to sell a Heritage at Stonebridge home: comps, HOA file, and staffed-gate showings. Call (702) 789-6561." },
  ],
  links: [{ rel: "canonical", href: `${SITE_ORIGIN}/home-selling-guide/` }],
};
