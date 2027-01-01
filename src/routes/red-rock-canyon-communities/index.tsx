import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { InnerGuidePage } from "~/components/community/InnerGuidePage";
import { DEFAULT_OG_IMAGE } from "~/config/community";
import { CONTENT_LASTMOD, SITE_ORIGIN } from "~/config/schema";

const faqs = [
  {
    question: "Is Heritage inside the conservation area?",
    answer: "No. It is a residential community in Summerlin West, ZIP 89138. Red Rock Canyon is nearby outdoor recreation.",
  },
  {
    question: "Are there mountain views?",
    answer: "Some homes may have views. Confirm on the specific lot. The clubhouse looks toward the Strip and Red Rock.",
  },
] as const;

const sections = [
  {
    heading: "What community facts are sourced near Red Rock?",
    answer: "Heritage at Stonebridge is guard-gated and 55+, with 421 single-story homes and clubhouse amenities. The community site lists Red Rock Canyon as nearby recreation.",
  },
  {
    heading: "How do I visit Red Rock and a home the same day?",
    answer: "Call (702) 789-6561 to schedule the showing first. Gate check-in is required. Confirm current conservation-area hours before you drive.",
  },
  {
    heading: "Where is the office?",
    answer: "930 Silverfir Court, Suite B, Las Vegas, NV 89138. Phone (702) 789-6561. Open daily, 8:00 AM–8:00 PM.",
  },
] as const;

const links = [
  { href: "/mountain-view-homes/", label: "Mountain view homes" },
  { href: "/55-plus-communities-red-rock-canyon/", label: "55+ near Red Rock" },
  { href: "/contact/", label: "Contact" },
] as const;

export default component$(() => {
  return (
    <>
      <InnerGuidePage
        eyebrow="Red Rock Canyon"
        title="Red Rock Canyon communities"
        lede="Heritage at Stonebridge is in Summerlin West, west Las Vegas, near Red Rock Canyon. Call (702) 789-6561 to tour."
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
          name: "Red Rock Canyon Communities | Heritage at Stonebridge",
          url: `${SITE_ORIGIN}/red-rock-canyon-communities/`,
          dateModified: CONTENT_LASTMOD,
          isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
        })}
      />
    </>
  );
});

export const head: DocumentHead = {
  title: "Red Rock Canyon Communities | Heritage at Stonebridge",
  meta: [
    {
      name: "description",
      content: "Communities near Red Rock Canyon, including Heritage at Stonebridge in Summerlin West 89138. Call (702) 789-6561.",
    },
    { name: "robots", content: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" },
    { property: "og:title", content: "Red Rock Canyon Communities | Heritage at Stonebridge" },
    { property: "og:description", content: "Communities near Red Rock Canyon, including Heritage at Stonebridge in Summerlin West 89138. Call (702) 789-6561." },
    { property: "og:image", content: DEFAULT_OG_IMAGE },
    { property: "og:type", content: "website" },
    { property: "og:url", content: `${SITE_ORIGIN}/red-rock-canyon-communities/` },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: "Red Rock Canyon Communities | Heritage at Stonebridge" },
    { name: "twitter:description", content: "Communities near Red Rock Canyon, including Heritage at Stonebridge in Summerlin West 89138. Call (702) 789-6561." },
  ],
  links: [{ rel: "canonical", href: `${SITE_ORIGIN}/red-rock-canyon-communities/` }],
};
