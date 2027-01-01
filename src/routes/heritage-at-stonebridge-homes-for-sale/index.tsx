import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { InnerGuidePage } from "~/components/community/InnerGuidePage";
import { DEFAULT_OG_IMAGE } from "~/config/community";
import { CONTENT_LASTMOD, SITE_ORIGIN } from "~/config/schema";

const faqs = [
  {
    question: "How many homes are in the community?",
    answer: "421 single-story Lennar homes.",
  },
  {
    question: "Can I see a home this week?",
    answer: "Call (702) 789-6561. Showings go through the staffed gate.",
  },
] as const;

const sections = [
  {
    heading: "What should I bring to a showing?",
    answer: "Photo ID for the gate, a list of must-haves, and questions about HOA dues and age rules.",
  },
  {
    heading: "Where is the office?",
    answer: "Crossbridge Dr, Las Vegas, NV 89138.",
  },
  {
    heading: "Who is the agent?",
    answer: "Dr. Jan Duffy, REALTOR®, license S.0197614.LLC, Berkshire Hathaway HomeServices Nevada Properties.",
  },
] as const;

const links = [
  { href: "/homes-for-sale-stonebridge-summerlin/", label: "Stonebridge homes for sale" },
  { href: "/buy-heritage-at-stonebridge/", label: "Buyer guide" },
  { href: "/amenities/", label: "Amenities" },
] as const;

export default component$(() => {
  return (
    <>
      <InnerGuidePage
        eyebrow="Heritage at Stonebridge · for sale"
        title="Heritage at Stonebridge homes for sale"
        lede="See live MLS homes in Heritage at Stonebridge. Prices change. Call (702) 789-6561. This page does not publish an invented list price."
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
          name: "Heritage at Stonebridge Homes for Sale | Dr. Jan Duffy",
          url: `${SITE_ORIGIN}/heritage-at-stonebridge-homes-for-sale/`,
          dateModified: CONTENT_LASTMOD,
          isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
        })}
      />
    </>
  );
});

export const head: DocumentHead = {
  title: "Heritage at Stonebridge Homes for Sale | Dr. Jan Duffy",
  meta: [
    {
      name: "description",
      content: "Heritage at Stonebridge homes for sale in Summerlin West 89138. Live MLS listings. Call (702) 789-6561.",
    },
    { name: "robots", content: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" },
    { property: "og:title", content: "Heritage at Stonebridge Homes for Sale | Dr. Jan Duffy" },
    { property: "og:description", content: "Heritage at Stonebridge homes for sale in Summerlin West 89138. Live MLS listings. Call (702) 789-6561." },
    { property: "og:image", content: DEFAULT_OG_IMAGE },
    { property: "og:type", content: "website" },
    { property: "og:url", content: `${SITE_ORIGIN}/heritage-at-stonebridge-homes-for-sale/` },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: "Heritage at Stonebridge Homes for Sale | Dr. Jan Duffy" },
    { name: "twitter:description", content: "Heritage at Stonebridge homes for sale in Summerlin West 89138. Live MLS listings. Call (702) 789-6561." },
  ],
  links: [{ rel: "canonical", href: `${SITE_ORIGIN}/heritage-at-stonebridge-homes-for-sale/` }],
};
