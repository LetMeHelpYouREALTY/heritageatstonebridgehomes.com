import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { InnerGuidePage } from "~/components/community/InnerGuidePage";
import { DEFAULT_OG_IMAGE } from "~/config/community";
import { CONTENT_LASTMOD, SITE_ORIGIN } from "~/config/schema";

const faqs = [
  {
    question: "Can I buy if I am under 55?",
    answer: "Heritage at Stonebridge is age-qualified. Confirm the current HOA rule before you write an offer.",
  },
  {
    question: "What is the starting price?",
    answer: "List prices change with the MLS. Call (702) 789-6561 for homes on the market now.",
  },
] as const;

const sections = [
  {
    heading: "What should I confirm first?",
    answer: "The age rule in the current HOA documents, monthly dues from those documents, and whether the home is on the live MLS.",
  },
  {
    heading: "How do showings work?",
    answer: "Visitors check in at the staffed gate. Guests can be pre-registered. Call (702) 789-6561 to set a tour.",
  },
  {
    heading: "Who writes the offer with me?",
    answer: "Dr. Jan Duffy, REALTOR®, license S.0197614.LLC. Office: Crossbridge Dr, Las Vegas, NV 89138.",
  },
] as const;

const links = [
  { href: "/buy-heritage-at-stonebridge", label: "Buy in Heritage" },
  { href: "/amenities", label: "Amenities" },
  { href: "/contact", label: "Contact" },
] as const;

export default component$(() => {
  return (
    <>
      <InnerGuidePage
        eyebrow="Buyer guide · Heritage at Stonebridge"
        title="Buying in Heritage at Stonebridge"
        lede="Confirm the 55+ rule, read the HOA documents, and tour the house. Call (702) 789-6561. List prices change with the MLS."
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
          name: "Buying in Heritage at Stonebridge | First-Time 55+ Buyers",
          url: `${SITE_ORIGIN}/first-time-buyers`,
          dateModified: CONTENT_LASTMOD,
          isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
        })}
      />
    </>
  );
});

export const head: DocumentHead = {
  title: "Buying in Heritage at Stonebridge | First-Time 55+ Buyers",
  meta: [
    {
      name: "description",
      content: "First steps for buying in Heritage at Stonebridge: age rule, HOA documents, staffed gate, and a tour with Dr. Jan Duffy. Call (702) 789-6561.",
    },
    { name: "robots", content: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" },
    { property: "og:title", content: "Buying in Heritage at Stonebridge | First-Time 55+ Buyers" },
    { property: "og:description", content: "First steps for buying in Heritage at Stonebridge: age rule, HOA documents, staffed gate, and a tour with Dr. Jan Duffy. Call (702) 789-6561." },
    { property: "og:image", content: DEFAULT_OG_IMAGE },
    { property: "og:type", content: "website" },
    { property: "og:url", content: `${SITE_ORIGIN}/first-time-buyers` },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: "Buying in Heritage at Stonebridge | First-Time 55+ Buyers" },
    { name: "twitter:description", content: "First steps for buying in Heritage at Stonebridge: age rule, HOA documents, staffed gate, and a tour with Dr. Jan Duffy. Call (702) 789-6561." },
  ],
  links: [{ rel: "canonical", href: `${SITE_ORIGIN}/first-time-buyers` }],
};
