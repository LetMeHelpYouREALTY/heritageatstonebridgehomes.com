import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { InnerGuidePage } from "~/components/community/InnerGuidePage";
import { DEFAULT_OG_IMAGE } from "~/config/community";
import { CONTENT_LASTMOD, SITE_ORIGIN } from "~/config/schema";

const faqs = [
  {
    question: "Is the office in Henderson?",
    answer: "No. The Google Business Profile address is Crossbridge Dr, Las Vegas, NV 89138.",
  },
  {
    question: "Can you still help with Henderson?",
    answer: "Yes. Call (702) 789-6561. This page does not rank Henderson communities.",
  },
] as const;

const sections = [
  {
    heading: "What should a comparison include?",
    answer: "Age rules, HOA dues, home size, gate type, and MLS price on a stated date.",
  },
  {
    heading: "Where is Heritage?",
    answer: "Summerlin West, Las Vegas 89138, not Henderson.",
  },
  {
    heading: "How do I start?",
    answer: "Call (702) 789-6561.",
  },
] as const;

const links = [
  { href: "/henderson-real-estate/", label: "Henderson real estate" },
  { href: "/community-comparison/", label: "Community comparison" },
  { href: "/contact/", label: "Contact" },
] as const;

export default component$(() => {
  return (
    <>
      <InnerGuidePage
        eyebrow="Henderson · active adult"
        title="Henderson active adult communities"
        lede="Dr. Jan Duffy's office is in Las Vegas 89138. Call (702) 789-6561 to compare Henderson 55+ communities with Heritage at Stonebridge using current HOA documents."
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
          name: "Henderson Active Adult Communities | Compare with Heritage",
          url: `${SITE_ORIGIN}/henderson-active-adult-communities/`,
          dateModified: CONTENT_LASTMOD,
          isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
        })}
      />
    </>
  );
});

export const head: DocumentHead = {
  title: "Henderson Active Adult Communities | Compare with Heritage",
  meta: [
    {
      name: "description",
      content: "Henderson active adult communities compared with Heritage at Stonebridge in Las Vegas 89138. Call (702) 789-6561.",
    },
    { name: "robots", content: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" },
    { property: "og:title", content: "Henderson Active Adult Communities | Compare with Heritage" },
    { property: "og:description", content: "Henderson active adult communities compared with Heritage at Stonebridge in Las Vegas 89138. Call (702) 789-6561." },
    { property: "og:image", content: DEFAULT_OG_IMAGE },
    { property: "og:type", content: "website" },
    { property: "og:url", content: `${SITE_ORIGIN}/henderson-active-adult-communities/` },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: "Henderson Active Adult Communities | Compare with Heritage" },
    { name: "twitter:description", content: "Henderson active adult communities compared with Heritage at Stonebridge in Las Vegas 89138. Call (702) 789-6561." },
  ],
  links: [{ rel: "canonical", href: `${SITE_ORIGIN}/henderson-active-adult-communities/` }],
};
