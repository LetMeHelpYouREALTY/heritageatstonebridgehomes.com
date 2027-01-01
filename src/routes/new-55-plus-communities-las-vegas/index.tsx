import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { InnerGuidePage } from "~/components/community/InnerGuidePage";
import { DEFAULT_OG_IMAGE } from "~/config/community";
import { CONTENT_LASTMOD, SITE_ORIGIN } from "~/config/schema";

const faqs = [
  {
    question: "Are new homes still being built?",
    answer: "Ask for the current builder and resale status. Inventory changes.",
  },
  {
    question: "What plans are published?",
    answer: "Cromwell, Stirling, and Evander. Square footage is on the luxury homes page.",
  },
] as const;

const sections = [
  {
    heading: "How do new and resale differ?",
    answer: "Builder warranties, lot premiums, and HOA timing can differ. Review the contract and HOA packet before you write.",
  },
  {
    heading: "Where is the community?",
    answer: "Summerlin West, Las Vegas, NV 89138.",
  },
  {
    heading: "How do I tour?",
    answer: "Call (702) 789-6561.",
  },
] as const;

const links = [
  { href: "/new-listing-heritage-at-stonebridge/", label: "New listing" },
  { href: "/luxury-homes/", label: "Luxury homes" },
  { href: "/contact/", label: "Contact" },
] as const;

export default component$(() => {
  return (
    <>
      <InnerGuidePage
        eyebrow="New 55+ homes · Las Vegas"
        title="New 55+ communities in Las Vegas"
        lede="Heritage at Stonebridge is a Lennar 55+ community in Summerlin West. Call (702) 789-6561 for current new and resale inventory. This page does not invent a completion year."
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
          name: "New 55+ Communities in Las Vegas | Heritage at Stonebridge",
          url: `${SITE_ORIGIN}/new-55-plus-communities-las-vegas/`,
          dateModified: CONTENT_LASTMOD,
          isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
        })}
      />
    </>
  );
});

export const head: DocumentHead = {
  title: "New 55+ Communities in Las Vegas | Heritage at Stonebridge",
  meta: [
    {
      name: "description",
      content: "New and resale 55+ homes in Las Vegas, including Heritage at Stonebridge. Call (702) 789-6561 for current inventory.",
    },
    { name: "robots", content: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" },
    { property: "og:title", content: "New 55+ Communities in Las Vegas | Heritage at Stonebridge" },
    { property: "og:description", content: "New and resale 55+ homes in Las Vegas, including Heritage at Stonebridge. Call (702) 789-6561 for current inventory." },
    { property: "og:image", content: DEFAULT_OG_IMAGE },
    { property: "og:type", content: "website" },
    { property: "og:url", content: `${SITE_ORIGIN}/new-55-plus-communities-las-vegas/` },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: "New 55+ Communities in Las Vegas | Heritage at Stonebridge" },
    { name: "twitter:description", content: "New and resale 55+ homes in Las Vegas, including Heritage at Stonebridge. Call (702) 789-6561 for current inventory." },
  ],
  links: [{ rel: "canonical", href: `${SITE_ORIGIN}/new-55-plus-communities-las-vegas/` }],
};
