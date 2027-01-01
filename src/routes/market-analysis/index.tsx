import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { InnerGuidePage } from "~/components/community/InnerGuidePage";
import { DEFAULT_OG_IMAGE } from "~/config/community";
import { CONTENT_LASTMOD, SITE_ORIGIN } from "~/config/schema";

const faqs = [
  {
    question: "What is the median home price in Summerlin?",
    answer: "UNKNOWN on this page until the MLS sheet is pulled. Call (702) 789-6561.",
  },
  {
    question: "Do you publish a list-to-sale ratio?",
    answer: "Not without a dated MLS source. Call for the current figure.",
  },
] as const;

const sections = [
  {
    heading: "Why are last year's percentages gone?",
    answer: "Unverified market stats mislead buyers and sellers. This page keeps community facts that are sourced and sends live numbers to a call.",
  },
  {
    heading: "What facts stay on the page?",
    answer: "421 single-story homes, staffed gate, clubhouse at 930 Silverfir Court, Suite A, office at 930 Silverfir Court, Suite B, Las Vegas, NV 89138, phone (702) 789-6561.",
  },
  {
    heading: "How do I get a personal report?",
    answer: "Call or text (702) 789-6561. Open daily, 8:00 AM–8:00 PM. Dr. Jan Duffy pulls sold comps from this community.",
  },
] as const;

const links = [
  { href: "/market-reports/", label: "Market reports" },
  { href: "/heritage-at-stonebridge-homes-for-sale/", label: "Homes for sale" },
  { href: "/sell-heritage-at-stonebridge/", label: "Sell" },
] as const;

export default component$(() => {
  return (
    <>
      <InnerGuidePage
        eyebrow="Market analysis · Heritage"
        title="Heritage at Stonebridge market analysis"
        lede="Unverified market stats stay off this page. Call (702) 789-6561 for a dated MLS sheet."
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
          name: "Heritage at Stonebridge Market Analysis | MLS Numbers",
          url: `${SITE_ORIGIN}/market-analysis/`,
          dateModified: CONTENT_LASTMOD,
          isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
        })}
      />
    </>
  );
});

export const head: DocumentHead = {
  title: "Heritage at Stonebridge Market Analysis | MLS Numbers",
  meta: [
    {
      name: "description",
      content: "Heritage at Stonebridge market analysis uses a dated MLS sheet. Call (702) 789-6561. No invented medians.",
    },
    { name: "robots", content: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" },
    { property: "og:title", content: "Heritage at Stonebridge Market Analysis | MLS Numbers" },
    { property: "og:description", content: "Heritage at Stonebridge market analysis uses a dated MLS sheet. Call (702) 789-6561. No invented medians." },
    { property: "og:image", content: DEFAULT_OG_IMAGE },
    { property: "og:type", content: "website" },
    { property: "og:url", content: `${SITE_ORIGIN}/market-analysis/` },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: "Heritage at Stonebridge Market Analysis | MLS Numbers" },
    { name: "twitter:description", content: "Heritage at Stonebridge market analysis uses a dated MLS sheet. Call (702) 789-6561. No invented medians." },
  ],
  links: [{ rel: "canonical", href: `${SITE_ORIGIN}/market-analysis/` }],
};
