import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { InnerGuidePage } from "~/components/community/InnerGuidePage";
import { DEFAULT_OG_IMAGE } from "~/config/community";
import { CONTENT_LASTMOD, SITE_ORIGIN } from "~/config/schema";

const faqs = [
  {
    question: "What 55+ communities are often compared?",
    answer: "Buyers often name Heritage at Stonebridge, Sun City Summerlin, Siena, and Del Webb communities. Each has a separate HOA, gate, and amenity list. Confirm current names and rules before you tour.",
  },
  {
    question: "How do I choose a Las Vegas 55+ community?",
    answer: "Match the age rule, monthly costs from current documents, floor plan, gate type, and the homes on the MLS that week. Call (702) 789-6561 for a side-by-side that uses dated sources.",
  },
] as const;

const sections = [
  {
    heading: "What stays off this Las Vegas 55+ page?",
    answer: "This page does not publish a #1 ranking, a star rating, or an invented starting price. Those claims go stale and can mislead a buyer. Live MLS numbers come from a call or the RealScout listings.",
  },
  {
    heading: "What can be stated for Heritage at Stonebridge?",
    answer: "The community site lists 421 single-story Lennar homes, a staffed gate, and a clubhouse in Summerlin West, ZIP 89138. Published plans list Cromwell, Stirling, and Evander collections. List prices change with the MLS.",
  },
  {
    heading: "How do I visit Heritage from this office?",
    answer: "Call (702) 789-6561. The office is 930 Silverfir Court, Suite B, Las Vegas, NV 89138, open daily 8:00 AM–8:00 PM. Visitors check in at the staffed gate with Dr. Jan Duffy.",
  },
] as const;

const links = [
  { href: "/best-55-plus-communities-las-vegas/", label: "Compare 55+ communities" },
  { href: "/55-plus-communities/", label: "55+ overview" },
  { href: "/contact/", label: "Contact Dr. Jan Duffy" },
] as const;

export default component$(() => {
  return (
    <>
      <InnerGuidePage
        eyebrow="Las Vegas 55+ guide"
        title="55+ communities in Las Vegas"
        lede="Compare sourced facts, not rankings. Heritage at Stonebridge is a guard-gated 55+ community in Summerlin West. Call (702) 789-6561."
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
          name: "55+ Communities in Las Vegas | Active Adult Guide",
          url: `${SITE_ORIGIN}/55-plus-communities-las-vegas/`,
          dateModified: CONTENT_LASTMOD,
          isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
        })}
      />
    </>
  );
});

export const head: DocumentHead = {
  title: "55+ Communities in Las Vegas | Active Adult Guide",
  meta: [
    {
      name: "description",
      content: "Guide to 55+ communities in Las Vegas, including Heritage at Stonebridge. Call (702) 789-6561.",
    },
    { name: "robots", content: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" },
    { property: "og:title", content: "55+ Communities in Las Vegas | Active Adult Guide" },
    { property: "og:description", content: "Guide to 55+ communities in Las Vegas, including Heritage at Stonebridge. Call (702) 789-6561." },
    { property: "og:image", content: DEFAULT_OG_IMAGE },
    { property: "og:type", content: "website" },
    { property: "og:url", content: `${SITE_ORIGIN}/55-plus-communities-las-vegas/` },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: "55+ Communities in Las Vegas | Active Adult Guide" },
    { name: "twitter:description", content: "Guide to 55+ communities in Las Vegas, including Heritage at Stonebridge. Call (702) 789-6561." },
  ],
  links: [{ rel: "canonical", href: `${SITE_ORIGIN}/55-plus-communities-las-vegas/` }],
};
