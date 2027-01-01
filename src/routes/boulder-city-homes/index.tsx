import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { InnerGuidePage } from "~/components/community/InnerGuidePage";
import { DEFAULT_OG_IMAGE } from "~/config/community";
import { CONTENT_LASTMOD, SITE_ORIGIN } from "~/config/schema";

const faqs = [
  {
    question: "Is the office in Boulder City?",
    answer: "No. The Google Business Profile address is Crossbridge Dr, Las Vegas, NV 89138.",
  },
  {
    question: "Do you publish Boulder City medians?",
    answer: "No. Call for the MLS sheet dated today.",
  },
] as const;

const sections = [
  {
    heading: "What can this office do?",
    answer: "Search current MLS listings, schedule tours, and review HOA or city documents.",
  },
  {
    heading: "Where is Heritage at Stonebridge?",
    answer: "Summerlin West, Las Vegas 89138.",
  },
  {
    heading: "How do I start?",
    answer: "Call (702) 789-6561.",
  },
] as const;

const links = [
  { href: "/las-vegas-real-estate/", label: "Las Vegas real estate" },
  { href: "/henderson-real-estate/", label: "Henderson real estate" },
  { href: "/contact/", label: "Contact" },
] as const;

export default component$(() => {
  return (
    <>
      <InnerGuidePage
        eyebrow="Boulder City"
        title="Boulder City homes"
        lede="Dr. Jan Duffy helps buyers and sellers in Boulder City and Las Vegas. Office: Crossbridge Dr, Las Vegas, NV 89138. Call (702) 789-6561."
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
          name: "Boulder City Homes | Dr. Jan Duffy",
          url: `${SITE_ORIGIN}/boulder-city-homes/`,
          dateModified: CONTENT_LASTMOD,
          isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
        })}
      />
    </>
  );
});

export const head: DocumentHead = {
  title: "Boulder City Homes | Dr. Jan Duffy",
  meta: [
    {
      name: "description",
      content: "Boulder City homes help from Dr. Jan Duffy. Office in Las Vegas 89138. Call (702) 789-6561.",
    },
    { name: "robots", content: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" },
    { property: "og:title", content: "Boulder City Homes | Dr. Jan Duffy" },
    { property: "og:description", content: "Boulder City homes help from Dr. Jan Duffy. Office in Las Vegas 89138. Call (702) 789-6561." },
    { property: "og:image", content: DEFAULT_OG_IMAGE },
    { property: "og:type", content: "website" },
    { property: "og:url", content: `${SITE_ORIGIN}/boulder-city-homes/` },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: "Boulder City Homes | Dr. Jan Duffy" },
    { name: "twitter:description", content: "Boulder City homes help from Dr. Jan Duffy. Office in Las Vegas 89138. Call (702) 789-6561." },
  ],
  links: [{ rel: "canonical", href: `${SITE_ORIGIN}/boulder-city-homes/` }],
};
