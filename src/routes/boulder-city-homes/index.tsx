import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { InnerGuidePage } from "~/components/community/InnerGuidePage";
import { DEFAULT_OG_IMAGE } from "~/config/community";
import { CONTENT_LASTMOD, SITE_ORIGIN } from "~/config/schema";

const faqs = [
  {
    question: "Is the office in Boulder City?",
    answer: "No. The office is 930 Silverfir Court, Suite B, Las Vegas, NV 89138. Phone (702) 789-6561.",
  },
  {
    question: "Can you pull Boulder City listings?",
    answer: "Yes. Call with the search criteria. This page does not invent Boulder City prices.",
  },
] as const;

const sections = [
  {
    heading: "What can this office do for Boulder City homes?",
    answer: "Dr. Jan Duffy can pull current Boulder City listings and HOA facts for the home you name. The office is in Summerlin West, Las Vegas 89138.",
  },
  {
    heading: "Where is Heritage at Stonebridge?",
    answer: "Summerlin West, ZIP 89138. It is a guard-gated 55+ Lennar community, separate from Boulder City. Clubhouse: 930 Silverfir Court, Suite A.",
  },
  {
    heading: "How do I start?",
    answer: "Call or text (702) 789-6561. Open daily, 8:00 AM–8:00 PM.",
  },
] as const;

const links = [
  { href: "/las-vegas-real-estate/", label: "Las Vegas real estate" },
  { href: "/heritage-at-stonebridge-homes-for-sale/", label: "Heritage homes" },
  { href: "/contact/", label: "Contact" },
] as const;

export default component$(() => {
  return (
    <>
      <InnerGuidePage
        eyebrow="Boulder City search · 89138 office"
        title="Boulder City homes"
        lede="This office is in Las Vegas 89138. Call (702) 789-6561 for Boulder City listings or a Heritage tour."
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
