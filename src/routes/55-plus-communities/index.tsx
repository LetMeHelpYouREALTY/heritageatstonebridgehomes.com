import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { InnerGuidePage } from "~/components/community/InnerGuidePage";
import { DEFAULT_OG_IMAGE } from "~/config/community";
import { CONTENT_LASTMOD, SITE_ORIGIN } from "~/config/schema";

const faqs = [
  {
    question: "Is Heritage at Stonebridge a 55+ community?",
    answer: "Yes. Heritage at Stonebridge is an age-qualified 55+ community. Confirm the current age rule in the HOA documents before you write an offer.",
  },
  {
    question: "Where is the office?",
    answer: "Heritage Stonebridge | Homes By Dr. Jan Duffy is at Crossbridge Dr, Las Vegas, NV 89138. Phone (702) 789-6561.",
  },
] as const;

const sections = [
  {
    heading: "What should a 55+ buyer check first?",
    answer: "Read the CC&Rs, age rules, HOA dues, and rental limits. Those documents control more than a brochure. Call (702) 789-6561 for the current packet.",
  },
  {
    heading: "What is on site at Heritage at Stonebridge?",
    answer: "The community site lists a staffed gate, clubhouse, pools, fitness, pickleball, and bocce. Clubhouse: 930 Silverfir Ct, Las Vegas, NV 89138.",
  },
  {
    heading: "How do I tour?",
    answer: "Call or text (702) 789-6561. Visitors check in at the staffed gate with Dr. Jan Duffy.",
  },
] as const;

const links = [
  { href: "/amenities/", label: "Heritage amenities" },
  { href: "/summerlin-55-plus-communities/", label: "Summerlin 55+ communities" },
  { href: "/buy-heritage-at-stonebridge/", label: "Buy in Heritage" },
] as const;

export default component$(() => {
  return (
    <>
      <InnerGuidePage
        eyebrow="55+ living · Las Vegas"
        title="55+ communities in Las Vegas"
        lede="Heritage at Stonebridge is a guard-gated 55+ Lennar community with 421 single-story homes in Summerlin West. Call (702) 789-6561 to compare current options."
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
          name: "55+ Communities in Las Vegas | Heritage at Stonebridge",
          url: `${SITE_ORIGIN}/55-plus-communities/`,
          dateModified: CONTENT_LASTMOD,
          isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
        })}
      />
    </>
  );
});

export const head: DocumentHead = {
  title: "55+ Communities in Las Vegas | Heritage at Stonebridge",
  meta: [
    {
      name: "description",
      content: "55+ living in Las Vegas with a focus on Heritage at Stonebridge, a guard-gated Lennar community in Summerlin West 89138. Call (702) 789-6561.",
    },
    { name: "robots", content: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" },
    { property: "og:title", content: "55+ Communities in Las Vegas | Heritage at Stonebridge" },
    { property: "og:description", content: "55+ living in Las Vegas with a focus on Heritage at Stonebridge, a guard-gated Lennar community in Summerlin West 89138. Call (702) 789-6561." },
    { property: "og:image", content: DEFAULT_OG_IMAGE },
    { property: "og:type", content: "website" },
    { property: "og:url", content: `${SITE_ORIGIN}/55-plus-communities/` },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: "55+ Communities in Las Vegas | Heritage at Stonebridge" },
    { name: "twitter:description", content: "55+ living in Las Vegas with a focus on Heritage at Stonebridge, a guard-gated Lennar community in Summerlin West 89138. Call (702) 789-6561." },
  ],
  links: [{ rel: "canonical", href: `${SITE_ORIGIN}/55-plus-communities/` }],
};
