import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { InnerGuidePage } from "~/components/community/InnerGuidePage";
import { DEFAULT_OG_IMAGE } from "~/config/community";
import { CONTENT_LASTMOD, SITE_ORIGIN } from "~/config/schema";

const faqs = [
  {
    question: "What ZIP is Heritage at Stonebridge?",
    answer: "89138.",
  },
  {
    question: "Where is the office?",
    answer: "Crossbridge Dr, Las Vegas, NV 89138. Phone (702) 789-6561.",
  },
] as const;

const sections = [
  {
    heading: "What is nearby?",
    answer: "Red Rock Canyon is west of Summerlin West. Confirm drive times for a specific address on tour day.",
  },
  {
    heading: "What homes are in Heritage?",
    answer: "421 single-story Lennar homes in three collections.",
  },
  {
    heading: "How do I search?",
    answer: "Use the listings on this page or call (702) 789-6561.",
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
        title="Northwest Las Vegas real estate"
        lede="Heritage at Stonebridge sits in Summerlin West, ZIP 89138, in northwest Las Vegas. Call (702) 789-6561 for homes on the market now."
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
          name: "Northwest Las Vegas Real Estate | Summerlin West 89138",
          url: `${SITE_ORIGIN}/northwest-las-vegas/`,
          dateModified: CONTENT_LASTMOD,
          isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
        })}
      />
    </>
  );
});

export const head: DocumentHead = {
  title: "Northwest Las Vegas Real Estate | Summerlin West 89138",
  meta: [
    {
      name: "description",
      content: "Northwest Las Vegas real estate with a focus on Heritage at Stonebridge in Summerlin West 89138. Call (702) 789-6561.",
    },
    { name: "robots", content: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" },
    { property: "og:title", content: "Northwest Las Vegas Real Estate | Summerlin West 89138" },
    { property: "og:description", content: "Northwest Las Vegas real estate with a focus on Heritage at Stonebridge in Summerlin West 89138. Call (702) 789-6561." },
    { property: "og:image", content: DEFAULT_OG_IMAGE },
    { property: "og:type", content: "website" },
    { property: "og:url", content: `${SITE_ORIGIN}/northwest-las-vegas/` },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: "Northwest Las Vegas Real Estate | Summerlin West 89138" },
    { name: "twitter:description", content: "Northwest Las Vegas real estate with a focus on Heritage at Stonebridge in Summerlin West 89138. Call (702) 789-6561." },
  ],
  links: [{ rel: "canonical", href: `${SITE_ORIGIN}/northwest-las-vegas/` }],
};
