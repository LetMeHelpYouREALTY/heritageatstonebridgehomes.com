import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { InnerGuidePage } from "~/components/community/InnerGuidePage";
import { DEFAULT_OG_IMAGE } from "~/config/community";
import { CONTENT_LASTMOD, SITE_ORIGIN } from "~/config/schema";

const faqs = [
  {
    question: "Is Heritage in Henderson?",
    answer: "No. Heritage at Stonebridge is in Summerlin West, Las Vegas, ZIP 89138.",
  },
  {
    question: "Do you rank Henderson communities?",
    answer: "No. Compare age rules, HOA dues, gate type, and current MLS price. Call (702) 789-6561.",
  },
] as const;

const sections = [
  {
    heading: "What should a Henderson comparison include?",
    answer: "Age rule, HOA dues from current documents, home size, gate type, and the MLS price on a stated date. This page does not invent those numbers.",
  },
  {
    heading: "Where is Heritage?",
    answer: "Summerlin West, Las Vegas 89138. 421 single-story Lennar homes, staffed gate, clubhouse at 930 Silverfir Court, Suite A. Office: 930 Silverfir Court, Suite B.",
  },
  {
    heading: "How do I start?",
    answer: "Call (702) 789-6561 with the Henderson communities you want compared. Open daily, 8:00 AM–8:00 PM.",
  },
] as const;

const links = [
  { href: "/community-comparison/", label: "Heritage comparison" },
  { href: "/henderson-real-estate/", label: "Henderson real estate" },
  { href: "/contact/", label: "Contact" },
] as const;

export default component$(() => {
  return (
    <>
      <InnerGuidePage
        eyebrow="Henderson comparison · Heritage"
        title="Henderson active adult communities"
        lede="Compare Henderson 55+ communities with Heritage at Stonebridge using current HOA documents. Call (702) 789-6561."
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
          name: "Henderson Active Adult Communities | Compare with Heritage",
          url: `${SITE_ORIGIN}/henderson-active-adult-communities/`,
          dateModified: CONTENT_LASTMOD,
          isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
        })}
      />
    </>
  );
});

export const head: DocumentHead = {
  title: "Henderson Active Adult Communities | Compare with Heritage",
  meta: [
    {
      name: "description",
      content: "Henderson active adult communities compared with Heritage at Stonebridge in Las Vegas 89138. Call (702) 789-6561.",
    },
    { name: "robots", content: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" },
    { property: "og:title", content: "Henderson Active Adult Communities | Compare with Heritage" },
    { property: "og:description", content: "Henderson active adult communities compared with Heritage at Stonebridge in Las Vegas 89138. Call (702) 789-6561." },
    { property: "og:image", content: DEFAULT_OG_IMAGE },
    { property: "og:type", content: "website" },
    { property: "og:url", content: `${SITE_ORIGIN}/henderson-active-adult-communities/` },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: "Henderson Active Adult Communities | Compare with Heritage" },
    { name: "twitter:description", content: "Henderson active adult communities compared with Heritage at Stonebridge in Las Vegas 89138. Call (702) 789-6561." },
  ],
  links: [{ rel: "canonical", href: `${SITE_ORIGIN}/henderson-active-adult-communities/` }],
};
