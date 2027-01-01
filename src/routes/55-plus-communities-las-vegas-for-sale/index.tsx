import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { InnerGuidePage } from "~/components/community/InnerGuidePage";
import { DEFAULT_OG_IMAGE } from "~/config/community";
import { CONTENT_LASTMOD, SITE_ORIGIN } from "~/config/schema";

const faqs = [
  {
    question: "How do I find 55+ homes for sale?",
    answer: "Call (702) 789-6561 or use the RealScout listings on this page. Prices change with the MLS. This site does not publish an invented starting price.",
  },
  {
    question: "Do you list star ratings?",
    answer: "No. Read the current Google reviews for Heritage Stonebridge | Homes By Dr. Jan Duffy. This site does not invent AggregateRating markup.",
  },
] as const;

const sections = [
  {
    heading: "What 55+ facts are sourced for Heritage?",
    answer: "Heritage at Stonebridge is guard-gated and age-qualified, with 421 single-story Lennar homes in Summerlin West 89138. The clubhouse at 930 Silverfir Court, Suite A holds pools, fitness, pickleball, and bocce.",
  },
  {
    heading: "What is not published on this for-sale page?",
    answer: "Invented list prices, sold prices, and star ratings stay off the page. A published number goes stale. Call for the MLS sheet dated today.",
  },
  {
    heading: "How do I tour a 55+ listing?",
    answer: "Call or text (702) 789-6561. Visitors check in at the staffed gate. Dr. Jan Duffy tours the house and reviews the HOA file before you write an offer.",
  },
] as const;

const links = [
  { href: "/heritage-at-stonebridge-homes-for-sale/", label: "Heritage homes for sale" },
  { href: "/55-plus-communities/", label: "55+ communities" },
  { href: "/contact/", label: "Contact" },
] as const;

export default component$(() => {
  return (
    <>
      <InnerGuidePage
        eyebrow="55+ for sale · Las Vegas"
        title="55+ homes for sale in Las Vegas"
        lede="Search current 55+ listings with Dr. Jan Duffy. Heritage at Stonebridge is in Summerlin West 89138. Call (702) 789-6561."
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
          name: "55+ Homes for Sale in Las Vegas | Heritage at Stonebridge",
          url: `${SITE_ORIGIN}/55-plus-communities-las-vegas-for-sale/`,
          dateModified: CONTENT_LASTMOD,
          isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
        })}
      />
    </>
  );
});

export const head: DocumentHead = {
  title: "55+ Homes for Sale in Las Vegas | Heritage at Stonebridge",
  meta: [
    {
      name: "description",
      content: "55+ homes for sale in Las Vegas, including Heritage at Stonebridge. Call (702) 789-6561 for current MLS listings.",
    },
    { name: "robots", content: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" },
    { property: "og:title", content: "55+ Homes for Sale in Las Vegas | Heritage at Stonebridge" },
    { property: "og:description", content: "55+ homes for sale in Las Vegas, including Heritage at Stonebridge. Call (702) 789-6561 for current MLS listings." },
    { property: "og:image", content: DEFAULT_OG_IMAGE },
    { property: "og:type", content: "website" },
    { property: "og:url", content: `${SITE_ORIGIN}/55-plus-communities-las-vegas-for-sale/` },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: "55+ Homes for Sale in Las Vegas | Heritage at Stonebridge" },
    { name: "twitter:description", content: "55+ homes for sale in Las Vegas, including Heritage at Stonebridge. Call (702) 789-6561 for current MLS listings." },
  ],
  links: [{ rel: "canonical", href: `${SITE_ORIGIN}/55-plus-communities-las-vegas-for-sale/` }],
};
