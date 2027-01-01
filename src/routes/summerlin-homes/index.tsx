import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { InnerGuidePage } from "~/components/community/InnerGuidePage";
import { DEFAULT_OG_IMAGE } from "~/config/community";
import { CONTENT_LASTMOD, SITE_ORIGIN } from "~/config/schema";

const faqs = [
  {
    question: "Is Heritage in Summerlin?",
    answer: "Yes. Heritage at Stonebridge is in Summerlin West, ZIP 89138. It is age-qualified 55+. Confirm the current HOA rule before you offer.",
  },
  {
    question: "Do you publish a Summerlin median?",
    answer: "No. A median goes stale. Call (702) 789-6561 for the MLS sheet dated today.",
  },
] as const;

const sections = [
  {
    heading: "What Summerlin villages do buyers ask about?",
    answer: "Summerlin West, The Ridges, and other Summerlin villages each have separate HOAs. This office focuses on Heritage at Stonebridge and can pull current listings for the villages you name.",
  },
  {
    heading: "What is listed for Heritage at Stonebridge?",
    answer: "The community site lists 421 single-story Lennar homes, a staffed gate, and a clubhouse at 930 Silverfir Court, Suite A. List prices change with the MLS.",
  },
  {
    heading: "How do I tour a Summerlin home in Heritage?",
    answer: "Call or text (702) 789-6561. Visitors check in at the staffed gate. Office: 930 Silverfir Court, Suite B, Las Vegas, NV 89138.",
  },
] as const;

const links = [
  { href: "/summerlin-55-plus-communities/", label: "Summerlin 55+" },
  { href: "/homes-for-sale-stonebridge-summerlin/", label: "Stonebridge homes" },
  { href: "/contact/", label: "Contact" },
] as const;

export default component$(() => {
  return (
    <>
      <InnerGuidePage
        eyebrow="Summerlin homes"
        title="Summerlin homes for sale"
        lede="Heritage at Stonebridge is a guard-gated 55+ community in Summerlin West. Call (702) 789-6561 for Summerlin homes on the market now."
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
          name: "Summerlin Homes for Sale | Heritage at Stonebridge",
          url: `${SITE_ORIGIN}/summerlin-homes/`,
          dateModified: CONTENT_LASTMOD,
          isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
        })}
      />
    </>
  );
});

export const head: DocumentHead = {
  title: "Summerlin Homes for Sale | Heritage at Stonebridge",
  meta: [
    {
      name: "description",
      content: "Summerlin homes for sale with a focus on Heritage at Stonebridge in Summerlin West 89138. Call (702) 789-6561.",
    },
    { name: "robots", content: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" },
    { property: "og:title", content: "Summerlin Homes for Sale | Heritage at Stonebridge" },
    { property: "og:description", content: "Summerlin homes for sale with a focus on Heritage at Stonebridge in Summerlin West 89138. Call (702) 789-6561." },
    { property: "og:image", content: DEFAULT_OG_IMAGE },
    { property: "og:type", content: "website" },
    { property: "og:url", content: `${SITE_ORIGIN}/summerlin-homes/` },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: "Summerlin Homes for Sale | Heritage at Stonebridge" },
    { name: "twitter:description", content: "Summerlin homes for sale with a focus on Heritage at Stonebridge in Summerlin West 89138. Call (702) 789-6561." },
  ],
  links: [{ rel: "canonical", href: `${SITE_ORIGIN}/summerlin-homes/` }],
};
