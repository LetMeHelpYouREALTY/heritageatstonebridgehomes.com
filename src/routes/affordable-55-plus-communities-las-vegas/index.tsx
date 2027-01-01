import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { InnerGuidePage } from "~/components/community/InnerGuidePage";
import { DEFAULT_OG_IMAGE } from "~/config/community";
import { CONTENT_LASTMOD, SITE_ORIGIN } from "~/config/schema";

const faqs = [
  {
    question: "What is the starting price in Heritage?",
    answer: "UNKNOWN until the MLS sheet is pulled. Call (702) 789-6561. This page does not invent a starting price.",
  },
  {
    question: "How should a budget search work?",
    answer: "Use the live list price, HOA dues from current documents, and the floor plan. A Las Vegas average is not a Heritage price.",
  },
] as const;

const sections = [
  {
    heading: "How should a 55+ budget search work?",
    answer: "Start with the live MLS price, the current HOA dues, and the floor plan. Cromwell plans list 1,232–1,422 sq ft. Larger Stirling and Evander plans cost differently. Call for today's sheet.",
  },
  {
    heading: "What does Heritage include?",
    answer: "421 single-story Lennar homes, a staffed gate, and a clubhouse with pools, fitness, pickleball, and bocce. Confirm dues in the HOA packet. This page does not invent them.",
  },
  {
    heading: "Who can help with a budget search?",
    answer: "Dr. Jan Duffy, REALTOR®, license S.0197614.LLC. Office: 930 Silverfir Court, Suite B, Las Vegas, NV 89138. Phone (702) 789-6561.",
  },
] as const;

const links = [
  { href: "/55-plus-communities-las-vegas-for-sale/", label: "55+ homes for sale" },
  { href: "/heritage-at-stonebridge-homes-for-sale/", label: "Heritage homes" },
  { href: "/contact/", label: "Contact" },
] as const;

export default component$(() => {
  return (
    <>
      <InnerGuidePage
        eyebrow="55+ budget search · Las Vegas"
        title="55+ homes in Las Vegas by budget"
        lede="Compare 55+ homes by current MLS price, HOA dues, and floor plan. Call (702) 789-6561. No invented starting prices."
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
          name: "55+ Homes in Las Vegas by Budget | Heritage at Stonebridge",
          url: `${SITE_ORIGIN}/affordable-55-plus-communities-las-vegas/`,
          dateModified: CONTENT_LASTMOD,
          isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
        })}
      />
    </>
  );
});

export const head: DocumentHead = {
  title: "55+ Homes in Las Vegas by Budget | Heritage at Stonebridge",
  meta: [
    {
      name: "description",
      content: "Compare 55+ homes in Las Vegas by current MLS price, HOA dues, and floor plan. Call (702) 789-6561. No invented starting prices.",
    },
    { name: "robots", content: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" },
    { property: "og:title", content: "55+ Homes in Las Vegas by Budget | Heritage at Stonebridge" },
    { property: "og:description", content: "Compare 55+ homes in Las Vegas by current MLS price, HOA dues, and floor plan. Call (702) 789-6561. No invented starting prices." },
    { property: "og:image", content: DEFAULT_OG_IMAGE },
    { property: "og:type", content: "website" },
    { property: "og:url", content: `${SITE_ORIGIN}/affordable-55-plus-communities-las-vegas/` },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: "55+ Homes in Las Vegas by Budget | Heritage at Stonebridge" },
    { name: "twitter:description", content: "Compare 55+ homes in Las Vegas by current MLS price, HOA dues, and floor plan. Call (702) 789-6561. No invented starting prices." },
  ],
  links: [{ rel: "canonical", href: `${SITE_ORIGIN}/affordable-55-plus-communities-las-vegas/` }],
};
