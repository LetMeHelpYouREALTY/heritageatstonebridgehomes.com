import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { InnerGuidePage } from "~/components/community/InnerGuidePage";
import { DEFAULT_OG_IMAGE } from "~/config/community";
import { CONTENT_LASTMOD, SITE_ORIGIN } from "~/config/schema";

const faqs = [
  {
    question: "Is Heritage still selling new homes?",
    answer: "Inventory changes. Call (702) 789-6561 for current new and resale listings. This page does not invent availability.",
  },
  {
    question: "How do new and resale differ?",
    answer: "A resale uses sold comps inside the community. A new home uses the builder sheet and the same HOA rules. Confirm both on a tour.",
  },
] as const;

const sections = [
  {
    heading: "How do new and resale Heritage homes differ?",
    answer: "Resale pricing uses sold homes inside Heritage at Stonebridge. New-home pricing uses the current builder sheet. Both still follow the 55+ HOA rule and the staffed gate.",
  },
  {
    heading: "Where is the community?",
    answer: "Summerlin West, Las Vegas, ZIP 89138. Clubhouse: 930 Silverfir Court, Suite A. Office: 930 Silverfir Court, Suite B, Las Vegas, NV 89138.",
  },
  {
    heading: "How do I tour a new or resale home?",
    answer: "Call (702) 789-6561. Visitors check in at the staffed gate. Open daily, 8:00 AM–8:00 PM.",
  },
] as const;

const links = [
  { href: "/heritage-at-stonebridge-homes-for-sale/", label: "Homes for sale" },
  { href: "/buy-heritage-at-stonebridge/", label: "Buyer guide" },
  { href: "/contact/", label: "Contact" },
] as const;

export default component$(() => {
  return (
    <>
      <InnerGuidePage
        eyebrow="New and resale · 55+"
        title="New 55+ communities in Las Vegas"
        lede="Heritage at Stonebridge is a Lennar 55+ community in Summerlin West. Ask about new and resale homes. Call (702) 789-6561."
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
          name: "New 55+ Communities in Las Vegas | Heritage at Stonebridge",
          url: `${SITE_ORIGIN}/new-55-plus-communities-las-vegas/`,
          dateModified: CONTENT_LASTMOD,
          isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
        })}
      />
    </>
  );
});

export const head: DocumentHead = {
  title: "New 55+ Communities in Las Vegas | Heritage at Stonebridge",
  meta: [
    {
      name: "description",
      content: "New and resale 55+ homes in Las Vegas, including Heritage at Stonebridge. Call (702) 789-6561.",
    },
    { name: "robots", content: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" },
    { property: "og:title", content: "New 55+ Communities in Las Vegas | Heritage at Stonebridge" },
    { property: "og:description", content: "New and resale 55+ homes in Las Vegas, including Heritage at Stonebridge. Call (702) 789-6561." },
    { property: "og:image", content: DEFAULT_OG_IMAGE },
    { property: "og:type", content: "website" },
    { property: "og:url", content: `${SITE_ORIGIN}/new-55-plus-communities-las-vegas/` },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: "New 55+ Communities in Las Vegas | Heritage at Stonebridge" },
    { name: "twitter:description", content: "New and resale 55+ homes in Las Vegas, including Heritage at Stonebridge. Call (702) 789-6561." },
  ],
  links: [{ rel: "canonical", href: `${SITE_ORIGIN}/new-55-plus-communities-las-vegas/` }],
};
