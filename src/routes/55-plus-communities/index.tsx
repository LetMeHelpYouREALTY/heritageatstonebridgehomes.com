import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { InnerGuidePage } from "~/components/community/InnerGuidePage";
import { DEFAULT_OG_IMAGE } from "~/config/community";
import { CONTENT_LASTMOD, SITE_ORIGIN } from "~/config/schema";

const faqs = [
  {
    question: "Is Heritage at Stonebridge a 55+ community?",
    answer: "Yes. Heritage at Stonebridge is age-qualified 55+. Confirm the current age rule, including any under-55 household rules, in the HOA documents before you write an offer. Call (702) 789-6561.",
  },
  {
    question: "Where is the office?",
    answer: "Heritage Stonebridge | Homes By Dr. Jan Duffy is at 930 Silverfir Court, Suite B, Las Vegas, NV 89138. Phone (702) 789-6561. Open daily, 8:00 AM–8:00 PM.",
  },
] as const;

const sections = [
  {
    heading: "What should a 55+ buyer check first?",
    answer: "Read the CC&Rs, the age rule, HOA dues, and rental limits in the current packet. Those documents control more than a brochure. Dr. Jan Duffy pulls the Heritage packet and walks the house through the staffed gate before you offer.",
  },
  {
    heading: "What is on site at Heritage at Stonebridge?",
    answer: "The community site lists a staffed gate, clubhouse, heated pools, fitness, pickleball, bocce, and walking paths. The HOA clubhouse is 930 Silverfir Court, Suite A, Las Vegas, NV 89138. That building is not the brokerage office.",
  },
  {
    heading: "How do I tour a 55+ home here?",
    answer: "Call or text (702) 789-6561. Visitors check in at the staffed gatehouse. Access is not a shared code. Bring the HOA questions you want answered on the same visit.",
  },
] as const;

const links = [
  { href: "/amenities/", label: "Heritage at Stonebridge amenities" },
  { href: "/summerlin-55-plus-communities/", label: "Summerlin 55+ communities" },
  { href: "/buy-heritage-at-stonebridge/", label: "Buy in Heritage at Stonebridge" },
] as const;

export default component$(() => {
  return (
    <>
      <InnerGuidePage
        eyebrow="55+ living · Las Vegas"
        title="55+ living in Las Vegas"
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
