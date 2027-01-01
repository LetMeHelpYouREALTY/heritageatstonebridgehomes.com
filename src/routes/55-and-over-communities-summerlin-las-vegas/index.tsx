import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { InnerGuidePage } from "~/components/community/InnerGuidePage";
import { DEFAULT_OG_IMAGE } from "~/config/community";
import { CONTENT_LASTMOD, SITE_ORIGIN } from "~/config/schema";

const faqs = [
  {
    question: "Is Heritage in Summerlin?",
    answer: "Yes. Heritage at Stonebridge is in Summerlin West, Las Vegas, ZIP 89138. The brokerage office is 930 Silverfir Court, Suite B, Las Vegas, NV 89138.",
  },
  {
    question: "Do Summerlin 55+ communities share one HOA?",
    answer: "No. Heritage, Sun City Summerlin, and other Summerlin communities each have separate HOAs, gates, and amenity lists.",
  },
] as const;

const sections = [
  {
    heading: "What is sourced for Heritage in Summerlin?",
    answer: "The community site lists 421 single-story Lennar homes, a staffed gate, and a clubhouse at 930 Silverfir Court, Suite A. Age qualification is 55+. Confirm the current rule in the HOA packet.",
  },
  {
    heading: "What other Summerlin names come up?",
    answer: "Buyers often ask about Sun City Summerlin and other Summerlin villages. Compare HOA dues from current documents, home size, and the MLS price on a stated date. This page does not rank them.",
  },
  {
    heading: "How do I tour Heritage in Summerlin West?",
    answer: "Call or text (702) 789-6561. Visitors check in at the staffed gate. Open daily, 8:00 AM–8:00 PM.",
  },
] as const;

const links = [
  { href: "/summerlin-55-plus-communities/", label: "Summerlin 55+ communities" },
  { href: "/sun-city-del-webb-real-estate/", label: "Sun City Summerlin" },
  { href: "/amenities/", label: "Amenities" },
] as const;

export default component$(() => {
  return (
    <>
      <InnerGuidePage
        eyebrow="Summerlin 55+"
        title="55+ communities in Summerlin, Las Vegas"
        lede="Heritage at Stonebridge is a guard-gated 55+ Lennar community in Summerlin West. Call (702) 789-6561 to compare Summerlin options."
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
