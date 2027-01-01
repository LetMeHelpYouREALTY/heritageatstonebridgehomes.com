import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { InnerGuidePage } from "~/components/community/InnerGuidePage";
import { DEFAULT_OG_IMAGE } from "~/config/community";
import { CONTENT_LASTMOD, SITE_ORIGIN } from "~/config/schema";

const faqs = [
  {
    question: "Are there golf-course lots inside Heritage at Stonebridge?",
    answer: "Confirm the specific lot on a tour. The community amenity list on this site is the clubhouse, pools, fitness, pickleball, bocce, trails, and staffed gate. Call (702) 789-6561.",
  },
  {
    question: "Where is the community?",
    answer: "Summerlin West, Las Vegas, NV 89138. Office: 930 Silverfir Court, Suite B, Las Vegas, NV 89138.",
  },
] as const;

const sections = [
  {
    heading: "Does Heritage at Stonebridge have its own golf course?",
    answer: "The community site lists pools, fitness, clubhouse, pickleball, bocce, trails, and a staffed gate. It does not list an on-site golf course. Ask about nearby Summerlin golf when you call.",
  },
  {
    heading: "What homes are for sale near Summerlin golf?",
    answer: "Live MLS listings appear through RealScout. Prices change. Published Heritage plans list Cromwell, Stirling, and Evander collections. Call (702) 789-6561.",
  },
  {
    heading: "How do I tour a Heritage home?",
    answer: "Visitors check in at the staffed gate. Call or text (702) 789-6561. Open daily, 8:00 AM–8:00 PM.",
  },
] as const;

const links = [
  { href: "/summerlin-homes/", label: "Summerlin homes" },
  { href: "/amenities/", label: "Amenities" },
  { href: "/heritage-at-stonebridge-homes-for-sale/", label: "Homes for sale" },
] as const;

export default component$(() => {
  return (
    <>
      <InnerGuidePage
        eyebrow="Summerlin West · 89138"
        title="Homes near Summerlin golf"
        lede="Heritage at Stonebridge is a guard-gated 55+ community in Summerlin West. Call (702) 789-6561 for homes on the market and nearby golf questions."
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
          name: "Homes near Summerlin Golf | Heritage at Stonebridge 89138",
          url: `${SITE_ORIGIN}/golf-course-homes/`,
          dateModified: CONTENT_LASTMOD,
          isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
        })}
      />
    </>
  );
});

export const head: DocumentHead = {
  title: "Homes near Summerlin Golf | Heritage at Stonebridge 89138",
  meta: [
    {
      name: "description",
      content: "Heritage at Stonebridge is a 55+ community in Summerlin West. Ask about nearby golf and current MLS homes. Call (702) 789-6561.",
    },
    { name: "robots", content: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" },
    { property: "og:title", content: "Homes near Summerlin Golf | Heritage at Stonebridge 89138" },
    { property: "og:description", content: "Heritage at Stonebridge is a 55+ community in Summerlin West. Ask about nearby golf and current MLS homes. Call (702) 789-6561." },
    { property: "og:image", content: DEFAULT_OG_IMAGE },
    { property: "og:type", content: "website" },
    { property: "og:url", content: `${SITE_ORIGIN}/golf-course-homes/` },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: "Homes near Summerlin Golf | Heritage at Stonebridge 89138" },
    { name: "twitter:description", content: "Heritage at Stonebridge is a 55+ community in Summerlin West. Ask about nearby golf and current MLS homes. Call (702) 789-6561." },
  ],
  links: [{ rel: "canonical", href: `${SITE_ORIGIN}/golf-course-homes/` }],
};
