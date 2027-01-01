import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { InnerGuidePage } from "~/components/community/InnerGuidePage";
import { DEFAULT_OG_IMAGE } from "~/config/community";
import { CONTENT_LASTMOD, SITE_ORIGIN } from "~/config/schema";

const faqs = [
  {
    question: "Where is Heritage in Summerlin?",
    answer: "Summerlin West, Las Vegas, ZIP 89138.",
  },
  {
    question: "How do I compare Summerlin 55+ communities?",
    answer: "Compare age rules, HOA dues, home size, and gate type using current documents. Call (702) 789-6561.",
  },
] as const;

const sections = [
  {
    heading: "What is unique about Heritage?",
    answer: "Staffed gate, 421 single-story Lennar homes, clubhouse at 930 Silverfir Ct.",
  },
  {
    heading: "What other Summerlin names come up?",
    answer: "Buyers often also ask about Sun City Summerlin, Siena, and Red Rock Country Club. Each has its own HOA rules.",
  },
  {
    heading: "How do I tour Heritage?",
    answer: "Call (702) 789-6561. Visitors check in at the staffed gate.",
  },
] as const;

const links = [
  { href: "/summerlin-55-plus-communities/", label: "Summerlin 55+ guide" },
  { href: "/sun-city-del-webb-real-estate/", label: "Sun City Summerlin" },
  { href: "/amenities/", label: "Amenities" },
] as const;

export default component$(() => {
  return (
    <>
      <InnerGuidePage
        eyebrow="Summerlin · 55+"
        title="55+ communities in Summerlin, Las Vegas"
        lede="Heritage at Stonebridge is a guard-gated 55+ Lennar community in Summerlin West. Call (702) 789-6561 to compare Summerlin 55+ options with current HOA documents."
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
          name: "55+ Communities in Summerlin | Heritage at Stonebridge",
          url: `${SITE_ORIGIN}/55-and-over-communities-summerlin-las-vegas/`,
          dateModified: CONTENT_LASTMOD,
          isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
        })}
      />
    </>
  );
});

export const head: DocumentHead = {
  title: "55+ Communities in Summerlin | Heritage at Stonebridge",
  meta: [
    {
      name: "description",
      content: "55+ communities in Summerlin, Las Vegas, including Heritage at Stonebridge in Summerlin West 89138. Call (702) 789-6561.",
    },
    { name: "robots", content: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" },
    { property: "og:title", content: "55+ Communities in Summerlin | Heritage at Stonebridge" },
    { property: "og:description", content: "55+ communities in Summerlin, Las Vegas, including Heritage at Stonebridge in Summerlin West 89138. Call (702) 789-6561." },
    { property: "og:image", content: DEFAULT_OG_IMAGE },
    { property: "og:type", content: "website" },
    { property: "og:url", content: `${SITE_ORIGIN}/55-and-over-communities-summerlin-las-vegas/` },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: "55+ Communities in Summerlin | Heritage at Stonebridge" },
    { name: "twitter:description", content: "55+ communities in Summerlin, Las Vegas, including Heritage at Stonebridge in Summerlin West 89138. Call (702) 789-6561." },
  ],
  links: [{ rel: "canonical", href: `${SITE_ORIGIN}/55-and-over-communities-summerlin-las-vegas/` }],
};
