import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { InnerGuidePage } from "~/components/community/InnerGuidePage";
import { DEFAULT_OG_IMAGE } from "~/config/community";
import { CONTENT_LASTMOD, SITE_ORIGIN } from "~/config/schema";

const faqs = [
  {
    question: "What does 55+ mean here?",
    answer: "Heritage at Stonebridge is age-qualified. Confirm the current household rule in the HOA documents before you write an offer.",
  },
  {
    question: "What amenities are on site?",
    answer: "Heated pools, fitness, clubhouse, pickleball, bocce, trails, and a staffed gate. Clubhouse: 930 Silverfir Court, Suite A, Las Vegas, NV 89138.",
  },
] as const;

const sections = [
  {
    heading: "What does 55+ mean at Heritage?",
    answer: "The community is age-qualified 55+. The current rule, including any under-55 household limits, lives in the HOA documents. Confirm it before you offer.",
  },
  {
    heading: "What amenities support an active adult day?",
    answer: "The community site lists heated pools, a hot tub, fitness classes, pickleball, bocce, and walking paths through desert landscaping. Hours for the clubhouse: 7:00 AM–7:00 PM daily.",
  },
  {
    heading: "How do I compare active adult communities?",
    answer: "Use current HOA dues, gate type, floor plan, and MLS price. Call (702) 789-6561. This page does not rank communities.",
  },
] as const;

const links = [
  { href: "/amenities/", label: "Amenities" },
  { href: "/active-adult-lifestyle-communities/", label: "Active adult lifestyle" },
  { href: "/community-comparison/", label: "Comparison" },
] as const;

export default component$(() => {
  return (
    <>
      <InnerGuidePage
        eyebrow="Active adult · 55+"
        title="Active adult communities"
        lede="Heritage at Stonebridge is a guard-gated 55+ Lennar community in Summerlin West. Compare amenities and HOA rules with Dr. Jan Duffy. Call (702) 789-6561."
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
          name: "Active Adult Communities | Heritage at Stonebridge 55+",
          url: `${SITE_ORIGIN}/active-adult-communities/`,
          dateModified: CONTENT_LASTMOD,
          isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
        })}
      />
    </>
  );
});

export const head: DocumentHead = {
  title: "Active Adult Communities | Heritage at Stonebridge 55+",
  meta: [
    {
      name: "description",
      content: "Heritage at Stonebridge is a guard-gated 55+ Lennar community in Summerlin West. Compare amenities and HOA rules with Dr. Jan Duffy. Call (702) 789-6561.",
    },
    { name: "robots", content: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" },
    { property: "og:title", content: "Active Adult Communities | Heritage at Stonebridge 55+" },
    { property: "og:description", content: "Heritage at Stonebridge is a guard-gated 55+ Lennar community in Summerlin West. Compare amenities and HOA rules with Dr. Jan Duffy. Call (702) 789-6561." },
    { property: "og:image", content: DEFAULT_OG_IMAGE },
    { property: "og:type", content: "website" },
    { property: "og:url", content: `${SITE_ORIGIN}/active-adult-communities/` },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: "Active Adult Communities | Heritage at Stonebridge 55+" },
    { name: "twitter:description", content: "Heritage at Stonebridge is a guard-gated 55+ Lennar community in Summerlin West. Compare amenities and HOA rules with Dr. Jan Duffy. Call (702) 789-6561." },
  ],
  links: [{ rel: "canonical", href: `${SITE_ORIGIN}/active-adult-communities/` }],
};
