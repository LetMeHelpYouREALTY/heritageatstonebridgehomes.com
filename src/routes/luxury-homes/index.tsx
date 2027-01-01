import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { InnerGuidePage } from "~/components/community/InnerGuidePage";
import { DEFAULT_OG_IMAGE } from "~/config/community";
import { CONTENT_LASTMOD, SITE_ORIGIN } from "~/config/schema";

const faqs = [
  {
    question: "Are Heritage at Stonebridge homes single-story?",
    answer: "The community site lists 421 single-story Lennar homes in this 55+ community.",
  },
  {
    question: "What is the list price?",
    answer: "List prices change with the MLS. Call (702) 789-6561 for homes on the market now. This site does not publish an invented starting price.",
  },
] as const;

const sections = [
  {
    heading: "What homes are in Heritage at Stonebridge?",
    answer: "Published plans list Cromwell at 1,232–1,422 sq ft, Stirling at 1,747–2,236 sq ft, and Evander at 2,515–2,873 sq ft. Confirm the plan on the live MLS sheet.",
  },
  {
    heading: "Where is the community?",
    answer: "Summerlin West, Las Vegas, ZIP 89138. The HOA clubhouse is 930 Silverfir Court, Suite A. Dr. Jan Duffy's office is 930 Silverfir Court, Suite B, Las Vegas, NV 89138.",
  },
  {
    heading: "How do I tour a home?",
    answer: "Call or text (702) 789-6561. Visitors check in at the staffed gate. Dr. Jan Duffy tours the house and reviews HOA documents with you.",
  },
] as const;

const links = [
  { href: "/amenities/", label: "Heritage at Stonebridge amenities" },
  { href: "/buy-heritage-at-stonebridge/", label: "Buy in Heritage at Stonebridge" },
  { href: "/heritage-at-stonebridge-homes-for-sale/", label: "Homes for sale in Heritage" },
] as const;

export default component$(() => {
  return (
    <>
      <InnerGuidePage
        eyebrow="Heritage homes · 89138"
        title="Heritage at Stonebridge home collections"
        lede="421 single-story Lennar homes in a guard-gated 55+ community. Call (702) 789-6561. List prices change with the MLS."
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
          name: "Heritage at Stonebridge Homes | Summerlin West 55+",
          url: `${SITE_ORIGIN}/luxury-homes/`,
          dateModified: CONTENT_LASTMOD,
          isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
        })}
      />
    </>
  );
});

export const head: DocumentHead = {
  title: "Heritage at Stonebridge Homes | Summerlin West 55+",
  meta: [
    {
      name: "description",
      content: "Single-story Heritage at Stonebridge homes in Summerlin West 89138. Cromwell, Stirling, and Evander plans. Call (702) 789-6561.",
    },
    { name: "robots", content: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" },
    { property: "og:title", content: "Heritage at Stonebridge Homes | Summerlin West 55+" },
    { property: "og:description", content: "Single-story Heritage at Stonebridge homes in Summerlin West 89138. Cromwell, Stirling, and Evander plans. Call (702) 789-6561." },
    { property: "og:image", content: DEFAULT_OG_IMAGE },
    { property: "og:type", content: "website" },
    { property: "og:url", content: `${SITE_ORIGIN}/luxury-homes/` },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: "Heritage at Stonebridge Homes | Summerlin West 55+" },
    { name: "twitter:description", content: "Single-story Heritage at Stonebridge homes in Summerlin West 89138. Cromwell, Stirling, and Evander plans. Call (702) 789-6561." },
  ],
  links: [{ rel: "canonical", href: `${SITE_ORIGIN}/luxury-homes/` }],
};
