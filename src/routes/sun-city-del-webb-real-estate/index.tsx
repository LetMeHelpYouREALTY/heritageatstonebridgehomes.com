import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { InnerGuidePage } from "~/components/community/InnerGuidePage";
import { DEFAULT_OG_IMAGE } from "~/config/community";
import { CONTENT_LASTMOD, SITE_ORIGIN } from "~/config/schema";

const faqs = [
  {
    question: "Is Heritage the same as Sun City?",
    answer: "No. They are separate communities with separate HOAs, gates, and amenities.",
  },
  {
    question: "Which one should I buy?",
    answer: "That depends on floor plan, HOA rules, and current listings. Call (702) 789-6561. This page does not rank communities.",
  },
] as const;

const sections = [
  {
    heading: "What can be compared fairly?",
    answer: "Home size, HOA dues from current documents, gate type, amenity list, and MLS price on a stated date.",
  },
  {
    heading: "Where is Dr. Jan Duffy's office?",
    answer: "Crossbridge Dr, Las Vegas, NV 89138. Phone (702) 789-6561.",
  },
  {
    heading: "How do I tour both?",
    answer: "Schedule with Dr. Jan Duffy. Bring the HOA packets for each community.",
  },
] as const;

const links = [
  { href: "/community-comparison/", label: "Community comparison" },
  { href: "/summerlin-homes/", label: "Summerlin homes" },
  { href: "/contact/", label: "Contact" },
] as const;

export default component$(() => {
  return (
    <>
      <InnerGuidePage
        eyebrow="Sun City Summerlin · comparison"
        title="Sun City Summerlin real estate"
        lede="Sun City Summerlin is a Del Webb 55+ community. Heritage at Stonebridge is a newer guard-gated Lennar 55+ community in Summerlin West. Call (702) 789-6561 to compare current listings."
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
          name: "Sun City Summerlin Real Estate | Compare with Heritage",
          url: `${SITE_ORIGIN}/sun-city-del-webb-real-estate/`,
          dateModified: CONTENT_LASTMOD,
          isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
        })}
      />
    </>
  );
});

export const head: DocumentHead = {
  title: "Sun City Summerlin Real Estate | Compare with Heritage",
  meta: [
    {
      name: "description",
      content: "Compare Sun City Summerlin with Heritage at Stonebridge using current HOA documents and MLS listings. Call (702) 789-6561.",
    },
    { name: "robots", content: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" },
    { property: "og:title", content: "Sun City Summerlin Real Estate | Compare with Heritage" },
    { property: "og:description", content: "Compare Sun City Summerlin with Heritage at Stonebridge using current HOA documents and MLS listings. Call (702) 789-6561." },
    { property: "og:image", content: DEFAULT_OG_IMAGE },
    { property: "og:type", content: "website" },
    { property: "og:url", content: `${SITE_ORIGIN}/sun-city-del-webb-real-estate/` },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: "Sun City Summerlin Real Estate | Compare with Heritage" },
    { name: "twitter:description", content: "Compare Sun City Summerlin with Heritage at Stonebridge using current HOA documents and MLS listings. Call (702) 789-6561." },
  ],
  links: [{ rel: "canonical", href: `${SITE_ORIGIN}/sun-city-del-webb-real-estate/` }],
};
