import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { InnerGuidePage } from "~/components/community/InnerGuidePage";
import { DEFAULT_OG_IMAGE } from "~/config/community";
import { CONTENT_LASTMOD, SITE_ORIGIN } from "~/config/schema";

const faqs = [
  {
    question: "What is the largest published plan?",
    answer: "Evander is listed at 2,515–2,873 sq ft.",
  },
  {
    question: "What is the price?",
    answer: "Call (702) 789-6561 for current MLS prices.",
  },
] as const;

const sections = [
  {
    heading: "What makes the community gated?",
    answer: "A staffed gatehouse. Visitors check in.",
  },
  {
    heading: "What amenities are listed?",
    answer: "Clubhouse, pools, fitness, pickleball, and bocce.",
  },
  {
    heading: "How do I tour?",
    answer: "Call (702) 789-6561.",
  },
] as const;

const links = [
  { href: "/luxury-homes/", label: "Luxury homes" },
  { href: "/luxury-living-guide/", label: "Living guide" },
  { href: "/amenities/", label: "Amenities" },
] as const;

export default component$(() => {
  return (
    <>
      <InnerGuidePage
        eyebrow="Luxury 55+ · Las Vegas"
        title="Luxury retirement communities in Las Vegas"
        lede="Heritage at Stonebridge offers single-story Lennar homes up to 2,873 sq ft on published Evander plans. Call (702) 789-6561. No invented list prices."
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
          name: "Luxury 55+ Communities in Las Vegas | Heritage",
          url: `${SITE_ORIGIN}/luxury-retirement-communities-las-vegas/`,
          dateModified: CONTENT_LASTMOD,
          isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
        })}
      />
    </>
  );
});

export const head: DocumentHead = {
  title: "Luxury 55+ Communities in Las Vegas | Heritage",
  meta: [
    {
      name: "description",
      content: "Luxury 55+ homes at Heritage at Stonebridge, Summerlin West 89138. Single-story Lennar plans. Call (702) 789-6561.",
    },
    { name: "robots", content: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" },
    { property: "og:title", content: "Luxury 55+ Communities in Las Vegas | Heritage" },
    { property: "og:description", content: "Luxury 55+ homes at Heritage at Stonebridge, Summerlin West 89138. Single-story Lennar plans. Call (702) 789-6561." },
    { property: "og:image", content: DEFAULT_OG_IMAGE },
    { property: "og:type", content: "website" },
    { property: "og:url", content: `${SITE_ORIGIN}/luxury-retirement-communities-las-vegas/` },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: "Luxury 55+ Communities in Las Vegas | Heritage" },
    { name: "twitter:description", content: "Luxury 55+ homes at Heritage at Stonebridge, Summerlin West 89138. Single-story Lennar plans. Call (702) 789-6561." },
  ],
  links: [{ rel: "canonical", href: `${SITE_ORIGIN}/luxury-retirement-communities-las-vegas/` }],
};
