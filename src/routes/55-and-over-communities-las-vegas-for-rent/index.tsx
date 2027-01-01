import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { InnerGuidePage } from "~/components/community/InnerGuidePage";
import { DEFAULT_OG_IMAGE } from "~/config/community";
import { CONTENT_LASTMOD, SITE_ORIGIN } from "~/config/schema";

const faqs = [
  {
    question: "Can I rent in Heritage at Stonebridge?",
    answer: "Rental rules live in the HOA documents. Ask Dr. Jan Duffy to confirm the current lease rules, including any minimum term, before you apply.",
  },
  {
    question: "What rent should I expect?",
    answer: "Rents change with the market. Call (702) 789-6561 for current listings. No rent is published here without a dated source.",
  },
] as const;

const sections = [
  {
    heading: "How do I search 55+ rentals in Las Vegas?",
    answer: "Call (702) 789-6561 with the move-in month, household size, and pet details. Dr. Jan Duffy checks current MLS rentals and the HOA lease rules for the community you name.",
  },
  {
    heading: "Is Heritage a rental community?",
    answer: "Heritage at Stonebridge is primarily a for-sale 55+ community with 421 single-story homes. Confirm any lease listing against the current HOA rules before you apply.",
  },
  {
    heading: "Where is the office for a rental search?",
    answer: "Heritage Stonebridge | Homes By Dr. Jan Duffy is at 930 Silverfir Court, Suite B, Las Vegas, NV 89138. Phone (702) 789-6561. Open daily, 8:00 AM–8:00 PM.",
  },
] as const;

const links = [
  { href: "/55-plus-communities-las-vegas-for-sale/", label: "55+ homes for sale" },
  { href: "/contact/", label: "Contact" },
  { href: "/homes-for-sale-stonebridge-summerlin/", label: "Homes for sale" },
] as const;

export default component$(() => {
  return (
    <>
      <InnerGuidePage
        eyebrow="55+ rentals · Las Vegas"
        title="55+ communities in Las Vegas for rent"
        lede="Rental inventory and HOA rental rules change. Call (702) 789-6561 for current 55+ rentals. This page does not publish invented rents."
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
          name: "55+ Rentals in Las Vegas | Heritage at Stonebridge",
          url: `${SITE_ORIGIN}/55-and-over-communities-las-vegas-for-rent/`,
          dateModified: CONTENT_LASTMOD,
          isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
        })}
      />
    </>
  );
});

export const head: DocumentHead = {
  title: "55+ Rentals in Las Vegas | Heritage at Stonebridge",
  meta: [
    {
      name: "description",
      content: "Ask about 55+ rentals in Las Vegas and rental rules at Heritage at Stonebridge. Call (702) 789-6561. No invented rents.",
    },
    { name: "robots", content: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" },
    { property: "og:title", content: "55+ Rentals in Las Vegas | Heritage at Stonebridge" },
    { property: "og:description", content: "Ask about 55+ rentals in Las Vegas and rental rules at Heritage at Stonebridge. Call (702) 789-6561. No invented rents." },
    { property: "og:image", content: DEFAULT_OG_IMAGE },
    { property: "og:type", content: "website" },
    { property: "og:url", content: `${SITE_ORIGIN}/55-and-over-communities-las-vegas-for-rent/` },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: "55+ Rentals in Las Vegas | Heritage at Stonebridge" },
    { name: "twitter:description", content: "Ask about 55+ rentals in Las Vegas and rental rules at Heritage at Stonebridge. Call (702) 789-6561. No invented rents." },
  ],
  links: [{ rel: "canonical", href: `${SITE_ORIGIN}/55-and-over-communities-las-vegas-for-rent/` }],
};
