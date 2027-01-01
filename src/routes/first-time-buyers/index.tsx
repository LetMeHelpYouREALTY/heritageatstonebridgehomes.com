import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { InnerGuidePage } from "~/components/community/InnerGuidePage";
import { DEFAULT_OG_IMAGE } from "~/config/community";
import { CONTENT_LASTMOD, SITE_ORIGIN, pageUrl } from "~/config/schema";

const faqs = [
  {
    question: "Can I buy in Heritage at Stonebridge if I am under 55?",
    answer:
      "Heritage at Stonebridge is age-qualified 55+. Confirm the current household rule in the governing documents before you write an offer. Call (702) 789-6561.",
  },
  {
    question: "What is the starting price in Heritage at Stonebridge?",
    answer: "List prices change with the MLS. Call (702) 789-6561 for homes on the market now.",
  },
] as const;

const sections = [
  {
    heading: "What do I confirm before a Heritage at Stonebridge tour?",
    answer:
      "Confirm the 55+ rule and monthly dues in the current HOA documents, then check that the home is on the live MLS. The clubhouse is at 930 Silverfir Court, Suite A. The brokerage office is 930 Silverfir Court, Suite B, Las Vegas, NV 89138. Call (702) 789-6561 to set the staffed-gate tour.",
  },
  {
    heading: "Which floor plans are in Heritage at Stonebridge?",
    answer:
      "Published plans list Cromwell at 1,232–1,422 sq ft, Stirling at 1,747–2,236 sq ft, and Evander at 2,515–2,873 sq ft. All 421 homes are single-story Lennar houses. Confirm the plan on the live MLS sheet before you tour.",
  },
  {
    heading: "How does a showing work at the staffed gate?",
    answer:
      "Visitors check in at the staffed gatehouse. Guests can be pre-registered. Access is not a shared gate code. Call (702) 789-6561 to set a tour with Dr. Jan Duffy.",
  },
  {
    heading: "How is an offer priced in this community?",
    answer:
      "The offer uses sold homes inside Heritage at Stonebridge, not a Las Vegas average. Dr. Jan Duffy, REALTOR®, license S.0197614.LLC, walks the house and the HOA file with you before you write.",
  },
] as const;

const links = [
  { href: "/buy-heritage-at-stonebridge/", label: "Buy in Heritage at Stonebridge" },
  { href: "/amenities/", label: "Heritage at Stonebridge amenities" },
  { href: "/homes-for-sale-stonebridge-summerlin/", label: "Homes for sale in Stonebridge, Summerlin" },
  { href: "/contact/", label: "Contact Dr. Jan Duffy" },
] as const;

export default component$(() => {
  return (
    <>
      <InnerGuidePage
        eyebrow="Buyer guide · Heritage at Stonebridge"
        title="Buying in Heritage at Stonebridge"
        lede="Confirm the 55+ rule, read the HOA documents, and tour the house through the staffed gate. Call (702) 789-6561. List prices change with the MLS."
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
          url: pageUrl("/first-time-buyers"),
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
      content:
        "Buying in Heritage at Stonebridge: 55+ rule, HOA documents, Cromwell Stirling Evander plans, and a staffed-gate tour with Dr. Jan Duffy. Call (702) 789-6561.",
    },
    { name: "robots", content: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" },
    { property: "og:title", content: "Buying in Heritage at Stonebridge | First-Time 55+ Buyers" },
    {
      property: "og:description",
      content:
        "Buying in Heritage at Stonebridge: 55+ rule, HOA documents, staffed gate, and a tour with Dr. Jan Duffy. Call (702) 789-6561.",
    },
    { property: "og:image", content: DEFAULT_OG_IMAGE },
    { property: "og:type", content: "website" },
    { property: "og:url", content: pageUrl("/first-time-buyers") },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: "Buying in Heritage at Stonebridge | First-Time 55+ Buyers" },
    {
      name: "twitter:description",
      content:
        "Buying in Heritage at Stonebridge: 55+ rule, HOA documents, staffed gate, and a tour with Dr. Jan Duffy. Call (702) 789-6561.",
    },
  ],
};
