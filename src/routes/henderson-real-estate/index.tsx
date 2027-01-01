import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { InnerGuidePage } from "~/components/community/InnerGuidePage";
import { DEFAULT_OG_IMAGE } from "~/config/community";
import { CONTENT_LASTMOD, SITE_ORIGIN } from "~/config/schema";

const faqs = [
  {
    question: "Is the office in Henderson?",
    answer: "No. Heritage Stonebridge | Homes By Dr. Jan Duffy is at 930 Silverfir Court, Suite B, Las Vegas, NV 89138. Phone (702) 789-6561.",
  },
  {
    question: "Can you pull Henderson listings?",
    answer: "Yes. Call with the area and the HOA questions. This page does not invent Henderson prices.",
  },
] as const;

const sections = [
  {
    heading: "What can this office do in Henderson?",
    answer: "Dr. Jan Duffy can pull current Henderson listings and HOA facts for the community you name. The office itself is in Summerlin West, Las Vegas 89138.",
  },
  {
    heading: "Where is Heritage at Stonebridge?",
    answer: "Summerlin West, Las Vegas, ZIP 89138. It is a separate 55+ community from Henderson neighborhoods. Clubhouse: 930 Silverfir Court, Suite A.",
  },
  {
    heading: "How do I start a Henderson search?",
    answer: "Call or text (702) 789-6561. Open daily, 8:00 AM–8:00 PM.",
  },
] as const;

const links = [
  { href: "/henderson-active-adult-communities/", label: "Henderson active adult" },
  { href: "/heritage-at-stonebridge-homes-for-sale/", label: "Heritage homes" },
  { href: "/contact/", label: "Contact" },
] as const;

export default component$(() => {
  return (
    <>
      <InnerGuidePage
        eyebrow="Henderson search · 89138 office"
        title="Henderson real estate"
        lede="This office is in Las Vegas 89138. Call (702) 789-6561 if you want Henderson listings or a Heritage comparison."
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
