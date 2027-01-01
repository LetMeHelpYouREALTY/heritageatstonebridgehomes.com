import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { InnerGuidePage } from "~/components/community/InnerGuidePage";
import { DEFAULT_OG_IMAGE } from "~/config/community";
import { CONTENT_LASTMOD, SITE_ORIGIN } from "~/config/schema";

const faqs = [
  {
    question: "Where is the office?",
    answer: "Crossbridge Dr, Las Vegas, NV 89138. Not a Henderson storefront.",
  },
  {
    question: "Do you publish Henderson medians?",
    answer: "No. Call for the MLS sheet dated today.",
  },
] as const;

const sections = [
  {
    heading: "What can this office do in Henderson?",
    answer: "Search current MLS listings, schedule tours, and review HOA documents.",
  },
  {
    heading: "Where is Heritage at Stonebridge?",
    answer: "Summerlin West, Las Vegas 89138.",
  },
  {
    heading: "How do I start?",
    answer: "Call (702) 789-6561. Open daily, 8:00 AM–8:00 PM.",
  },
] as const;

const links = [
  { href: "/henderson-active-adult-communities/", label: "Henderson active adult" },
  { href: "/las-vegas-real-estate/", label: "Las Vegas real estate" },
  { href: "/contact/", label: "Contact" },
] as const;

export default component$(() => {
  return (
    <>
      <InnerGuidePage
        eyebrow="Henderson real estate"
        title="Henderson real estate"
        lede="Dr. Jan Duffy helps buyers and sellers in Henderson and Las Vegas. The office address is Crossbridge Dr, Las Vegas, NV 89138. Call (702) 789-6561."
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
          name: "Henderson Real Estate | Dr. Jan Duffy",
          url: `${SITE_ORIGIN}/henderson-real-estate/`,
          dateModified: CONTENT_LASTMOD,
          isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
        })}
      />
    </>
  );
});

export const head: DocumentHead = {
  title: "Henderson Real Estate | Dr. Jan Duffy",
  meta: [
    {
      name: "description",
      content: "Henderson real estate help from Dr. Jan Duffy. Office in Las Vegas 89138. Call (702) 789-6561.",
    },
    { name: "robots", content: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" },
    { property: "og:title", content: "Henderson Real Estate | Dr. Jan Duffy" },
    { property: "og:description", content: "Henderson real estate help from Dr. Jan Duffy. Office in Las Vegas 89138. Call (702) 789-6561." },
    { property: "og:image", content: DEFAULT_OG_IMAGE },
    { property: "og:type", content: "website" },
    { property: "og:url", content: `${SITE_ORIGIN}/henderson-real-estate/` },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: "Henderson Real Estate | Dr. Jan Duffy" },
    { name: "twitter:description", content: "Henderson real estate help from Dr. Jan Duffy. Office in Las Vegas 89138. Call (702) 789-6561." },
  ],
  links: [{ rel: "canonical", href: `${SITE_ORIGIN}/henderson-real-estate/` }],
};
