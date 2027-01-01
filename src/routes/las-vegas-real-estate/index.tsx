import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { InnerGuidePage } from "~/components/community/InnerGuidePage";
import { DEFAULT_OG_IMAGE } from "~/config/community";
import { CONTENT_LASTMOD, SITE_ORIGIN } from "~/config/schema";

const faqs = [
  {
    question: "What is the office address?",
    answer: "Crossbridge Dr, Las Vegas, NV 89138.",
  },
  {
    question: "What is the phone number?",
    answer: "(702) 789-6561. Open daily, 8:00 AM–8:00 PM.",
  },
] as const;

const sections = [
  {
    heading: "What does this office handle?",
    answer: "Buyer tours, seller pricing from current MLS comps, and HOA document review for Heritage at Stonebridge.",
  },
  {
    heading: "Do you publish market averages here?",
    answer: "No. Medians and days on market stay unpublished until the MLS sheet is pulled for that date.",
  },
  {
    heading: "How do I start?",
    answer: "Call or text (702) 789-6561.",
  },
] as const;

const links = [
  { href: "/summerlin-homes/", label: "Summerlin homes" },
  { href: "/buy-heritage-at-stonebridge/", label: "Buy" },
  { href: "/sell-heritage-at-stonebridge/", label: "Sell" },
] as const;

export default component$(() => {
  return (
    <>
      <InnerGuidePage
        eyebrow="Las Vegas real estate"
        title="Las Vegas real estate with Dr. Jan Duffy"
        lede="Dr. Jan Duffy helps buyers and sellers in Las Vegas, with a focus on Heritage at Stonebridge in Summerlin West 89138. Call (702) 789-6561."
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
          name: "Las Vegas Real Estate | Heritage at Stonebridge Realtor",
          url: `${SITE_ORIGIN}/las-vegas-real-estate/`,
          dateModified: CONTENT_LASTMOD,
          isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
        })}
      />
    </>
  );
});

export const head: DocumentHead = {
  title: "Las Vegas Real Estate | Heritage at Stonebridge Realtor",
  meta: [
    {
      name: "description",
      content: "Las Vegas real estate help from Dr. Jan Duffy, focused on Heritage at Stonebridge in Summerlin West 89138. Call (702) 789-6561.",
    },
    { name: "robots", content: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" },
    { property: "og:title", content: "Las Vegas Real Estate | Heritage at Stonebridge Realtor" },
    { property: "og:description", content: "Las Vegas real estate help from Dr. Jan Duffy, focused on Heritage at Stonebridge in Summerlin West 89138. Call (702) 789-6561." },
    { property: "og:image", content: DEFAULT_OG_IMAGE },
    { property: "og:type", content: "website" },
    { property: "og:url", content: `${SITE_ORIGIN}/las-vegas-real-estate/` },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: "Las Vegas Real Estate | Heritage at Stonebridge Realtor" },
    { name: "twitter:description", content: "Las Vegas real estate help from Dr. Jan Duffy, focused on Heritage at Stonebridge in Summerlin West 89138. Call (702) 789-6561." },
  ],
  links: [{ rel: "canonical", href: `${SITE_ORIGIN}/las-vegas-real-estate/` }],
};
