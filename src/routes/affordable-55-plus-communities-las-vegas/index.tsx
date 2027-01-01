import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { InnerGuidePage } from "~/components/community/InnerGuidePage";
import { DEFAULT_OG_IMAGE } from "~/config/community";
import { CONTENT_LASTMOD, SITE_ORIGIN } from "~/config/schema";

const faqs = [
  {
    question: "What is the cheapest 55+ home in Las Vegas?",
    answer: "That figure changes with the MLS. Call (702) 789-6561 for the current list. This site does not invent a starting price.",
  },
  {
    question: "Does Heritage publish HOA dues here?",
    answer: "No. HOA dues belong on the current association documents. Ask for the packet dated today.",
  },
] as const;

const sections = [
  {
    heading: "How should a budget search work?",
    answer: "Start with cash to close, monthly HOA, taxes, and insurance. Then match floor plans. Cromwell starts at 1,232 sq ft on the published plan sheet.",
  },
  {
    heading: "What does Heritage include?",
    answer: "Guard-gated 55+ community, 421 single-story homes, clubhouse amenities in Summerlin West 89138.",
  },
  {
    heading: "Who can help?",
    answer: "Dr. Jan Duffy, REALTOR®, license S.0197614.LLC. Call (702) 789-6561.",
  },
] as const;

const links = [
  { href: "/luxury-homes/", label: "Luxury homes" },
  { href: "/55-plus-communities-las-vegas-for-sale/", label: "55+ homes for sale" },
  { href: "/contact/", label: "Contact" },
] as const;

export default component$(() => {
  return (
    <>
      <InnerGuidePage
        eyebrow="55+ homes · Las Vegas"
        title="55+ homes in Las Vegas by budget"
        lede="Price, HOA dues, and inventory change. Call (702) 789-6561 for homes that fit a stated budget. This page does not publish an invented starting price."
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
