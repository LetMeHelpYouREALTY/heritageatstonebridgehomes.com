import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { InnerGuidePage } from "~/components/community/InnerGuidePage";
import { DEFAULT_OG_IMAGE } from "~/config/community";
import { CONTENT_LASTMOD, SITE_ORIGIN } from "~/config/schema";

const faqs = [
  {
    question: "Is Heritage at Stonebridge 55+?",
    answer: "Yes. It is a 55+ Lennar community in Summerlin West, Las Vegas 89138.",
  },
  {
    question: "Who can confirm the age rule?",
    answer: "Dr. Jan Duffy will check the current HOA documents. Call (702) 789-6561.",
  },
] as const;

const sections = [
  {
    heading: "What does 55+ mean here?",
    answer: "Heritage at Stonebridge is age-qualified. Ask Dr. Jan Duffy to confirm the age rule in the current HOA documents before you write an offer.",
  },
  {
    heading: "What amenities are on site?",
    answer: "Pools, fitness, pickleball, bocce, a fire-pit lawn, and a staffed gate. Confirm current hours with the HOA.",
  },
  {
    heading: "How do I compare communities?",
    answer: "Call (702) 789-6561. Compare HOA dues, age rules, and current MLS listings. This site does not invent prices for other communities.",
  },
] as const;

const links = [
  { href: "/55-plus-communities/", label: "55+ communities" },
  { href: "/summerlin-55-plus-communities/", label: "Summerlin 55+ communities" },
  { href: "/amenities/", label: "Amenities" },
] as const;

export default component$(() => {
  return (
    <>
      <InnerGuidePage
        eyebrow="55+ · Summerlin West"
        title="Active adult living at Heritage at Stonebridge"
        lede="Heritage at Stonebridge is an age-qualified 55+ community with a staffed gate and a clubhouse. Call (702) 789-6561 to compare it with other Summerlin 55+ options."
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
          name: "Active Adult Communities | Heritage at Stonebridge 55+",
          url: `${SITE_ORIGIN}/active-adult-communities/`,
          dateModified: CONTENT_LASTMOD,
          isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
        })}
      />
    </>
  );
});

export const head: DocumentHead = {
  title: "Active Adult Communities | Heritage at Stonebridge 55+",
  meta: [
    {
      name: "description",
      content: "Heritage at Stonebridge is a guard-gated 55+ Lennar community in Summerlin West. Compare amenities and HOA rules with Dr. Jan Duffy. Call (702) 789-6561.",
    },
    { name: "robots", content: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" },
    { property: "og:title", content: "Active Adult Communities | Heritage at Stonebridge 55+" },
    { property: "og:description", content: "Heritage at Stonebridge is a guard-gated 55+ Lennar community in Summerlin West. Compare amenities and HOA rules with Dr. Jan Duffy. Call (702) 789-6561." },
    { property: "og:image", content: DEFAULT_OG_IMAGE },
    { property: "og:type", content: "website" },
    { property: "og:url", content: `${SITE_ORIGIN}/active-adult-communities/` },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: "Active Adult Communities | Heritage at Stonebridge 55+" },
    { name: "twitter:description", content: "Heritage at Stonebridge is a guard-gated 55+ Lennar community in Summerlin West. Compare amenities and HOA rules with Dr. Jan Duffy. Call (702) 789-6561." },
  ],
  links: [{ rel: "canonical", href: `${SITE_ORIGIN}/active-adult-communities/` }],
};
