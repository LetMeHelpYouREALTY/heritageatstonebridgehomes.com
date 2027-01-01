import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { InnerGuidePage } from "~/components/community/InnerGuidePage";
import { DEFAULT_OG_IMAGE } from "~/config/community";
import { CONTENT_LASTMOD, SITE_ORIGIN } from "~/config/schema";

const faqs = [
  {
    question: "What is the best 55+ community in Las Vegas?",
    answer: "There is no single sourced ranking. Match HOA rules, floor plan, and current MLS price to your household. Call (702) 789-6561.",
  },
  {
    question: "What facts are sourced for Heritage?",
    answer: "55+, guard-gated, 421 single-story Lennar homes, Summerlin West 89138. Clubhouse: 930 Silverfir Court, Suite A.",
  },
] as const;

const sections = [
  {
    heading: "How this office compares 55+ communities",
    answer: "Age rules, HOA dues from current documents, home size, gate type, amenity list, and MLS price on a stated date. Last year's averages stay off the comparison.",
  },
  {
    heading: "What this page will not do",
    answer: "It will not invent a rank, a star rating, or a starting price. Read current Google reviews for this office. Live prices come from the MLS.",
  },
  {
    heading: "How do I tour Heritage?",
    answer: "Call (702) 789-6561. Office: 930 Silverfir Court, Suite B, Las Vegas, NV 89138. Visitors check in at the staffed gate.",
  },
] as const;

const links = [
  { href: "/55-plus-communities-las-vegas/", label: "55+ guide" },
  { href: "/community-comparison/", label: "Heritage comparison" },
  { href: "/contact/", label: "Contact" },
] as const;

export default component$(() => {
  return (
    <>
      <InnerGuidePage
        eyebrow="Compare 55+ · Las Vegas"
        title="Compare 55+ communities in Las Vegas"
        lede="This page compares sourced facts. It does not publish a #1 ranking or star rating. Call (702) 789-6561."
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
          name: "Compare 55+ Communities in Las Vegas | Heritage",
          url: `${SITE_ORIGIN}/best-55-plus-communities-las-vegas/`,
          dateModified: CONTENT_LASTMOD,
          isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
        })}
      />
    </>
  );
});

export const head: DocumentHead = {
  title: "Compare 55+ Communities in Las Vegas | Heritage",
  meta: [
    {
      name: "description",
      content: "Compare 55+ communities in Las Vegas with sourced facts. Heritage at Stonebridge, Summerlin West 89138. Call (702) 789-6561.",
    },
    { name: "robots", content: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" },
    { property: "og:title", content: "Compare 55+ Communities in Las Vegas | Heritage" },
    { property: "og:description", content: "Compare 55+ communities in Las Vegas with sourced facts. Heritage at Stonebridge, Summerlin West 89138. Call (702) 789-6561." },
    { property: "og:image", content: DEFAULT_OG_IMAGE },
    { property: "og:type", content: "website" },
    { property: "og:url", content: `${SITE_ORIGIN}/best-55-plus-communities-las-vegas/` },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: "Compare 55+ Communities in Las Vegas | Heritage" },
    { name: "twitter:description", content: "Compare 55+ communities in Las Vegas with sourced facts. Heritage at Stonebridge, Summerlin West 89138. Call (702) 789-6561." },
  ],
  links: [{ rel: "canonical", href: `${SITE_ORIGIN}/best-55-plus-communities-las-vegas/` }],
};
