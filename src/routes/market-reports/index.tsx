import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { InnerGuidePage } from "~/components/community/InnerGuidePage";
import { DEFAULT_OG_IMAGE } from "~/config/community";
import { CONTENT_LASTMOD, SITE_ORIGIN } from "~/config/schema";

const faqs = [
  {
    question: "What is the median price in Heritage at Stonebridge?",
    answer: "UNKNOWN until the MLS sheet is pulled. Call (702) 789-6561 for the current number.",
  },
  {
    question: "Do you invent star ratings or market stats?",
    answer: "No. This site does not invent list prices, sold prices, or star ratings.",
  },
] as const;

const sections = [
  {
    heading: "Where do the numbers come from?",
    answer: "Listing data on this site comes from the MLS through RealScout and can change without notice. Dr. Jan Duffy prices from sold homes inside Heritage at Stonebridge, not a Las Vegas average.",
  },
  {
    heading: "What can I get on a call?",
    answer: "Current homes for sale, recent closed sales in this community, and HOA questions. Office: 930 Silverfir Court, Suite B, Las Vegas, NV 89138. Open daily, 8:00 AM–8:00 PM.",
  },
  {
    heading: "Why no median price on this page?",
    answer: "A published median goes stale. UNKNOWN figures stay off the page until the MLS sheet is pulled for that date.",
  },
] as const;

const links = [
  { href: "/market-analysis/", label: "Market analysis" },
  { href: "/heritage-at-stonebridge-homes-for-sale/", label: "Homes for sale" },
  { href: "/sell-heritage-at-stonebridge/", label: "Sell in Heritage" },
] as const;

export default component$(() => {
  return (
    <>
      <InnerGuidePage
        eyebrow="Market report · Heritage at Stonebridge"
        title="Heritage at Stonebridge market report"
        lede="List prices, sold prices, and days on market change with the MLS. This page does not publish unverified averages. Call (702) 789-6561 for the current sheet."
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
          name: "Heritage at Stonebridge Market Report | Call for MLS Numbers",
          url: `${SITE_ORIGIN}/market-reports/`,
          dateModified: CONTENT_LASTMOD,
          isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
        })}
      />
    </>
  );
});

export const head: DocumentHead = {
  title: "Heritage at Stonebridge Market Report | Call for MLS Numbers",
  meta: [
    {
      name: "description",
      content: "Heritage at Stonebridge market numbers change with the MLS. Call (702) 789-6561 for current list prices, sold prices, and days on market.",
    },
    { name: "robots", content: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" },
    { property: "og:title", content: "Heritage at Stonebridge Market Report | Call for MLS Numbers" },
    { property: "og:description", content: "Heritage at Stonebridge market numbers change with the MLS. Call (702) 789-6561 for current list prices, sold prices, and days on market." },
    { property: "og:image", content: DEFAULT_OG_IMAGE },
    { property: "og:type", content: "website" },
    { property: "og:url", content: `${SITE_ORIGIN}/market-reports/` },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: "Heritage at Stonebridge Market Report | Call for MLS Numbers" },
    { name: "twitter:description", content: "Heritage at Stonebridge market numbers change with the MLS. Call (702) 789-6561 for current list prices, sold prices, and days on market." },
  ],
  links: [{ rel: "canonical", href: `${SITE_ORIGIN}/market-reports/` }],
};
