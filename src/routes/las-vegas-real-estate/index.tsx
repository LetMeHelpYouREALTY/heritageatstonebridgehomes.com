import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { InnerGuidePage } from "~/components/community/InnerGuidePage";
import { DEFAULT_OG_IMAGE } from "~/config/community";
import { CONTENT_LASTMOD, SITE_ORIGIN } from "~/config/schema";

const faqs = [
  {
    question: "What does this office handle?",
    answer: "Buying and selling, with a focus on Heritage at Stonebridge. Call (702) 789-6561 with the address or community you want to tour.",
  },
  {
    question: "Do you publish market averages here?",
    answer: "No. Call for a dated MLS sheet. This page does not invent medians.",
  },
] as const;

const sections = [
  {
    heading: "What does this office handle in Las Vegas?",
    answer: "Dr. Jan Duffy helps buyers and sellers, with a focus on Heritage at Stonebridge in Summerlin West. She pulls MLS comps and HOA documents for the home you name.",
  },
  {
    heading: "Do you publish Las Vegas market averages here?",
    answer: "No. Averages go stale and are not a Heritage price. Call (702) 789-6561 for the sheet dated today.",
  },
  {
    heading: "How do I start?",
    answer: "Call or text (702) 789-6561. Office: 930 Silverfir Court, Suite B, Las Vegas, NV 89138. Open daily, 8:00 AM–8:00 PM.",
  },
] as const;

const links = [
  { href: "/heritage-at-stonebridge-homes-for-sale/", label: "Heritage homes" },
  { href: "/summerlin-homes/", label: "Summerlin homes" },
  { href: "/contact/", label: "Contact" },
] as const;

export default component$(() => {
  return (
    <>
      <InnerGuidePage
        eyebrow="Las Vegas · 89138 office"
        title="Las Vegas real estate help"
        lede="This office works from 930 Silverfir Court, Suite B, in Summerlin West, with a focus on Heritage at Stonebridge. Call (702) 789-6561."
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
          name: "Las Vegas Real Estate | Heritage at Stonebridge Office",
          url: `${SITE_ORIGIN}/las-vegas-real-estate/`,
          dateModified: CONTENT_LASTMOD,
          isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
        })}
      />
    </>
  );
});

export const head: DocumentHead = {
  title: "Las Vegas Real Estate | Heritage at Stonebridge Office",
  meta: [
    {
      name: "description",
      content: "Las Vegas real estate help from Dr. Jan Duffy in Summerlin West 89138. Focus on Heritage at Stonebridge. Call (702) 789-6561.",
    },
    { name: "robots", content: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" },
    { property: "og:title", content: "Las Vegas Real Estate | Heritage at Stonebridge Office" },
    { property: "og:description", content: "Las Vegas real estate help from Dr. Jan Duffy in Summerlin West 89138. Focus on Heritage at Stonebridge. Call (702) 789-6561." },
    { property: "og:image", content: DEFAULT_OG_IMAGE },
    { property: "og:type", content: "website" },
    { property: "og:url", content: `${SITE_ORIGIN}/las-vegas-real-estate/` },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: "Las Vegas Real Estate | Heritage at Stonebridge Office" },
    { name: "twitter:description", content: "Las Vegas real estate help from Dr. Jan Duffy in Summerlin West 89138. Focus on Heritage at Stonebridge. Call (702) 789-6561." },
  ],
  links: [{ rel: "canonical", href: `${SITE_ORIGIN}/las-vegas-real-estate/` }],
};
