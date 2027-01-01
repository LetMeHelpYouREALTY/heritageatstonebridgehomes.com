import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { InnerGuidePage } from "~/components/community/InnerGuidePage";
import { DEFAULT_OG_IMAGE } from "~/config/community";
import { CONTENT_LASTMOD, SITE_ORIGIN } from "~/config/schema";

const faqs = [
  {
    question: "Do you publish prices for Sun City or other communities?",
    answer: "No. Call for current MLS numbers. This site does not invent list prices for Heritage or for any other community.",
  },
  {
    question: "Where is Heritage at Stonebridge?",
    answer: "Summerlin West, Las Vegas, NV 89138. Office: 930 Silverfir Court, Suite B, Las Vegas, NV 89138. Phone (702) 789-6561.",
  },
] as const;

const sections = [
  {
    heading: "What should a Heritage comparison include?",
    answer: "Age rule, HOA dues from current documents, amenities, gate access, and homes on the MLS that week. Averages from last year are not a substitute for a dated sheet.",
  },
  {
    heading: "What is unique about Heritage at Stonebridge?",
    answer: "The community site lists 421 single-story Lennar homes, a staffed gate, and a clubhouse with pools, fitness, pickleball, and bocce. The clubhouse is 930 Silverfir Court, Suite A.",
  },
  {
    heading: "How do I get a side-by-side?",
    answer: "Call (702) 789-6561. Dr. Jan Duffy will pull current listings and HOA facts for the communities you name. Open daily, 8:00 AM–8:00 PM.",
  },
] as const;

const links = [
  { href: "/summerlin-55-plus-communities/", label: "Summerlin 55+ communities" },
  { href: "/sun-city-del-webb-real-estate/", label: "Sun City and Del Webb" },
  { href: "/amenities/", label: "Heritage amenities" },
] as const;

export default component$(() => {
  return (
    <>
      <InnerGuidePage
        eyebrow="Community comparison · Summerlin"
        title="Compare Heritage at Stonebridge"
        lede="Compare age rules, HOA dues, amenities, and live MLS listings. Call (702) 789-6561. This page does not invent prices for any community."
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
          name: "Compare Heritage at Stonebridge | Summerlin 55+ Communities",
          url: `${SITE_ORIGIN}/community-comparison/`,
          dateModified: CONTENT_LASTMOD,
          isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
        })}
      />
    </>
  );
});

export const head: DocumentHead = {
  title: "Compare Heritage at Stonebridge | Summerlin 55+ Communities",
  meta: [
    {
      name: "description",
      content: "Compare Heritage at Stonebridge with other Summerlin 55+ communities using HOA documents and current MLS listings. Call (702) 789-6561.",
    },
    { name: "robots", content: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" },
    { property: "og:title", content: "Compare Heritage at Stonebridge | Summerlin 55+ Communities" },
    { property: "og:description", content: "Compare Heritage at Stonebridge with other Summerlin 55+ communities using HOA documents and current MLS listings. Call (702) 789-6561." },
    { property: "og:image", content: DEFAULT_OG_IMAGE },
    { property: "og:type", content: "website" },
    { property: "og:url", content: `${SITE_ORIGIN}/community-comparison/` },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: "Compare Heritage at Stonebridge | Summerlin 55+ Communities" },
    { name: "twitter:description", content: "Compare Heritage at Stonebridge with other Summerlin 55+ communities using HOA documents and current MLS listings. Call (702) 789-6561." },
  ],
  links: [{ rel: "canonical", href: `${SITE_ORIGIN}/community-comparison/` }],
};
