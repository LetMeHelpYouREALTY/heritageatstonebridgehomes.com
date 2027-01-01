import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { InnerGuidePage } from "~/components/community/InnerGuidePage";
import { DEFAULT_OG_IMAGE } from "~/config/community";
import { CONTENT_LASTMOD, SITE_ORIGIN } from "~/config/schema";

const faqs = [
  {
    question: "Where do listing photos come from?",
    answer: "Live listing photos come from the MLS through RealScout. The home photo on this site is a Lennar elevation rendering, not a listing photo.",
  },
  {
    question: "What should I bring to a showing?",
    answer: "Photo ID for the staffed gate, the floor-plan questions you have, and the HOA items you want confirmed. Call (702) 789-6561 to set the time.",
  },
] as const;

const sections = [
  {
    heading: "What should I bring to a Heritage showing?",
    answer: "Photo ID for gate check-in, a list of floor-plan questions, and the HOA items you want confirmed. Visitors check in at the staffed gatehouse.",
  },
  {
    heading: "Where is the office?",
    answer: "Heritage Stonebridge | Homes By Dr. Jan Duffy is at 930 Silverfir Court, Suite B, Las Vegas, NV 89138. Phone (702) 789-6561. Open daily, 8:00 AM–8:00 PM.",
  },
  {
    heading: "Who is the agent?",
    answer: "Dr. Jan Duffy, REALTOR®, license S.0197614.LLC, with Berkshire Hathaway HomeServices Nevada Properties. She tours Heritage homes and reviews the HOA file with you.",
  },
] as const;

const links = [
  { href: "/homes-for-sale-stonebridge-summerlin/", label: "Stonebridge homes" },
  { href: "/real-estate/", label: "Listing search" },
  { href: "/buy-heritage-at-stonebridge/", label: "Buyer guide" },
] as const;

export default component$(() => {
  return (
    <>
      <InnerGuidePage
        eyebrow="Homes for sale · Heritage"
        title="Heritage at Stonebridge homes for sale"
        lede="Live MLS homes in this Summerlin West 55+ community. Call (702) 789-6561. List prices change."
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
