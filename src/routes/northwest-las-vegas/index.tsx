import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { InnerGuidePage } from "~/components/community/InnerGuidePage";
import { DEFAULT_OG_IMAGE } from "~/config/community";
import { CONTENT_LASTMOD, SITE_ORIGIN } from "~/config/schema";

const faqs = [
  {
    question: "What is nearby?",
    answer: "The community site lists Downtown Summerlin, Summerlin Library, Summerlin parks and trails, and Red Rock Canyon as nearby. Confirm hours before you go.",
  },
  {
    question: "What homes are in Heritage?",
    answer: "421 single-story Lennar homes. Published plans list Cromwell, Stirling, and Evander collections.",
  },
] as const;

const sections = [
  {
    heading: "What is nearby in northwest Las Vegas?",
    answer: "The community site lists Downtown Summerlin, the Summerlin Library, Summerlin parks and trails, and Red Rock Canyon. Heritage itself is a guard-gated 55+ community in 89138.",
  },
  {
    heading: "What homes are in Heritage at Stonebridge?",
    answer: "421 single-story Lennar homes with a staffed gate and clubhouse. List prices change with the MLS. Call (702) 789-6561.",
  },
  {
    heading: "How do I search northwest Las Vegas homes?",
    answer: "Call (702) 789-6561 or use the RealScout listings on this page. Office: 930 Silverfir Court, Suite B, Las Vegas, NV 89138.",
  },
] as const;

const links = [
  { href: "/summerlin-homes/", label: "Summerlin homes" },
  { href: "/red-rock-canyon-communities/", label: "Red Rock communities" },
  { href: "/contact/", label: "Contact" },
] as const;

export default component$(() => {
  return (
    <>
      <InnerGuidePage
        eyebrow="Northwest Las Vegas · 89138"
        title="Northwest Las Vegas homes"
        lede="Heritage at Stonebridge is in Summerlin West, ZIP 89138. Call (702) 789-6561 for homes on the market now."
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
          name: "Northwest Las Vegas Homes | Heritage at Stonebridge",
          url: `${SITE_ORIGIN}/northwest-las-vegas/`,
          dateModified: CONTENT_LASTMOD,
          isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
        })}
      />
    </>
  );
});

export const head: DocumentHead = {
  title: "Northwest Las Vegas Homes | Heritage at Stonebridge",
  meta: [
    {
      name: "description",
      content: "Northwest Las Vegas homes with a focus on Heritage at Stonebridge in Summerlin West 89138. Call (702) 789-6561.",
    },
    { name: "robots", content: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" },
    { property: "og:title", content: "Northwest Las Vegas Homes | Heritage at Stonebridge" },
    { property: "og:description", content: "Northwest Las Vegas homes with a focus on Heritage at Stonebridge in Summerlin West 89138. Call (702) 789-6561." },
    { property: "og:image", content: DEFAULT_OG_IMAGE },
    { property: "og:type", content: "website" },
    { property: "og:url", content: `${SITE_ORIGIN}/northwest-las-vegas/` },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: "Northwest Las Vegas Homes | Heritage at Stonebridge" },
    { name: "twitter:description", content: "Northwest Las Vegas homes with a focus on Heritage at Stonebridge in Summerlin West 89138. Call (702) 789-6561." },
  ],
  links: [{ rel: "canonical", href: `${SITE_ORIGIN}/northwest-las-vegas/` }],
};
