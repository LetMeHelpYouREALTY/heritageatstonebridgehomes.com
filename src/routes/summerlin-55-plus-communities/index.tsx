import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { InnerGuidePage } from "~/components/community/InnerGuidePage";
import { DEFAULT_OG_IMAGE } from "~/config/community";
import { CONTENT_LASTMOD, SITE_ORIGIN } from "~/config/schema";

const faqs = [
  {
    question: "Which Summerlin 55+ communities do buyers ask about?",
    answer: "Heritage at Stonebridge, Sun City Summerlin, Siena, and Red Rock Country Club. Each has separate rules.",
  },
  {
    question: "Do you rank them?",
    answer: "No. Compare sourced facts: home size, HOA dues, gate type, and current MLS price.",
  },
] as const;

const sections = [
  {
    heading: "What is sourced for Heritage?",
    answer: "55+, guard-gated, 421 single-story homes, Summerlin West 89138.",
  },
  {
    heading: "Where is the clubhouse?",
    answer: "930 Silverfir Ct. Brokerage office: Crossbridge Dr, Las Vegas, NV 89138.",
  },
  {
    heading: "How do I tour?",
    answer: "Call (702) 789-6561.",
  },
] as const;

const links = [
  { href: "/sun-city-del-webb-real-estate/", label: "Sun City Summerlin" },
  { href: "/community-comparison/", label: "Comparison" },
  { href: "/amenities/", label: "Amenities" },
] as const;

export default component$(() => {
  return (
    <>
      <InnerGuidePage
        eyebrow="Summerlin 55+"
        title="Summerlin 55+ communities"
        lede="Compare Summerlin 55+ communities with current HOA documents. Heritage at Stonebridge is in Summerlin West. Call (702) 789-6561."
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
          name: "Summerlin 55+ Communities | Heritage at Stonebridge",
          url: `${SITE_ORIGIN}/summerlin-55-plus-communities/`,
          dateModified: CONTENT_LASTMOD,
          isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
        })}
      />
    </>
  );
});

export const head: DocumentHead = {
  title: "Summerlin 55+ Communities | Heritage at Stonebridge",
  meta: [
    {
      name: "description",
      content: "Summerlin 55+ communities including Heritage at Stonebridge in Summerlin West 89138. Call (702) 789-6561.",
    },
    { name: "robots", content: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" },
    { property: "og:title", content: "Summerlin 55+ Communities | Heritage at Stonebridge" },
    { property: "og:description", content: "Summerlin 55+ communities including Heritage at Stonebridge in Summerlin West 89138. Call (702) 789-6561." },
    { property: "og:image", content: DEFAULT_OG_IMAGE },
    { property: "og:type", content: "website" },
    { property: "og:url", content: `${SITE_ORIGIN}/summerlin-55-plus-communities/` },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: "Summerlin 55+ Communities | Heritage at Stonebridge" },
    { name: "twitter:description", content: "Summerlin 55+ communities including Heritage at Stonebridge in Summerlin West 89138. Call (702) 789-6561." },
  ],
  links: [{ rel: "canonical", href: `${SITE_ORIGIN}/summerlin-55-plus-communities/` }],
};
