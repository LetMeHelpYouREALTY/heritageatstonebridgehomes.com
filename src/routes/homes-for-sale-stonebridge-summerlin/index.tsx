import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { InnerGuidePage } from "~/components/community/InnerGuidePage";
import { DEFAULT_OG_IMAGE } from "~/config/community";
import { CONTENT_LASTMOD, SITE_ORIGIN } from "~/config/schema";

const faqs = [
  {
    question: "What is the list price?",
    answer: "List prices change with the MLS. Call (702) 789-6561. This site does not publish an invented starting price.",
  },
  {
    question: "Are the homes single-story?",
    answer: "The community site lists 421 single-story Lennar homes in this 55+ community.",
  },
] as const;

const sections = [
  {
    heading: "Which collections are in the community?",
    answer: "Published plans list Cromwell at 1,232–1,422 sq ft, Stirling at 1,747–2,236 sq ft, and Evander at 2,515–2,873 sq ft. Confirm the plan on the live MLS sheet.",
  },
  {
    heading: "How do showings work in Stonebridge?",
    answer: "Visitors check in at the staffed gate. Guests can be pre-registered. Call (702) 789-6561 to schedule with Dr. Jan Duffy.",
  },
  {
    heading: "Where is the brokerage office?",
    answer: "930 Silverfir Court, Suite B, Las Vegas, NV 89138. Hours: open daily, 8:00 AM–8:00 PM. The clubhouse at 930 Silverfir Court, Suite A is the HOA building.",
  },
] as const;

const links = [
  { href: "/heritage-at-stonebridge-homes-for-sale/", label: "Heritage homes for sale" },
  { href: "/buy-heritage-at-stonebridge/", label: "Buyer guide" },
  { href: "/real-estate/", label: "Search tools" },
] as const;

export default component$(() => {
  return (
    <>
      <InnerGuidePage
        eyebrow="Homes for sale · Summerlin West 89138"
        title="Homes for sale in Stonebridge, Summerlin"
        lede="Heritage at Stonebridge is a guard-gated 55+ Lennar community in Summerlin West. Three collections: Cromwell, Stirling, and Evander. Call (702) 789-6561 for homes on the market now."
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
          name: "Homes for Sale in Stonebridge, Summerlin | Dr. Jan Duffy",
          url: `${SITE_ORIGIN}/homes-for-sale-stonebridge-summerlin/`,
          dateModified: CONTENT_LASTMOD,
          isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
        })}
      />
    </>
  );
});

export const head: DocumentHead = {
  title: "Homes for Sale in Stonebridge, Summerlin | Dr. Jan Duffy",
  meta: [
    {
      name: "description",
      content: "Homes for sale in Heritage at Stonebridge, Summerlin West 89138. Live MLS listings. Call (702) 789-6561. No invented list prices.",
    },
    { name: "robots", content: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" },
    { property: "og:title", content: "Homes for Sale in Stonebridge, Summerlin | Dr. Jan Duffy" },
    { property: "og:description", content: "Homes for sale in Heritage at Stonebridge, Summerlin West 89138. Live MLS listings. Call (702) 789-6561. No invented list prices." },
    { property: "og:image", content: DEFAULT_OG_IMAGE },
    { property: "og:type", content: "website" },
    { property: "og:url", content: `${SITE_ORIGIN}/homes-for-sale-stonebridge-summerlin/` },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: "Homes for Sale in Stonebridge, Summerlin | Dr. Jan Duffy" },
    { name: "twitter:description", content: "Homes for sale in Heritage at Stonebridge, Summerlin West 89138. Live MLS listings. Call (702) 789-6561. No invented list prices." },
  ],
  links: [{ rel: "canonical", href: `${SITE_ORIGIN}/homes-for-sale-stonebridge-summerlin/` }],
};
