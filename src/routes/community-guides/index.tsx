import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { InnerGuidePage } from "~/components/community/InnerGuidePage";
import { DEFAULT_OG_IMAGE } from "~/config/community";
import { CONTENT_LASTMOD, SITE_ORIGIN } from "~/config/schema";

const faqs = [
  {
    question: "Is the clubhouse the real estate office?",
    answer: "No. The clubhouse is the HOA building at 930 Silverfir Court, Suite A. The brokerage office is 930 Silverfir Court, Suite B, Las Vegas, NV 89138.",
  },
  {
    question: "How do I start a tour?",
    answer: "Call or text (702) 789-6561. Open daily, 8:00 AM–8:00 PM. Visitors check in at the staffed gate.",
  },
] as const;

const sections = [
  {
    heading: "How do visitors enter Heritage at Stonebridge?",
    answer: "A staffed gatehouse checks visitors. Access is not a shared code. Showings can use QuickPass pre-registration or a temporary gate code.",
  },
  {
    heading: "Where is the clubhouse and what are the hours?",
    answer: "930 Silverfir Court, Suite A, Las Vegas, NV 89138. Clubhouse phone (725) 204-7908. Hours posted on the community site: Monday–Sunday, 7:00 AM–7:00 PM.",
  },
  {
    heading: "Where is Dr. Jan Duffy's office?",
    answer: "930 Silverfir Court, Suite B, Las Vegas, NV 89138. Phone (702) 789-6561. Open daily, 8:00 AM–8:00 PM. License S.0197614.LLC.",
  },
] as const;

const links = [
  { href: "/amenities/", label: "Amenities" },
  { href: "/buy-heritage-at-stonebridge/", label: "Buy" },
  { href: "/sell-heritage-at-stonebridge/", label: "Sell" },
] as const;

export default component$(() => {
  return (
    <>
      <InnerGuidePage
        eyebrow="Community guide · 89138"
        title="Heritage at Stonebridge community guide"
        lede="421 single-story Lennar homes, a staffed gate, and a clubhouse in Summerlin West. Call (702) 789-6561 to tour."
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
          name: "Heritage at Stonebridge Community Guide | Summerlin West",
          url: `${SITE_ORIGIN}/community-guides/`,
          dateModified: CONTENT_LASTMOD,
          isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
        })}
      />
    </>
  );
});

export const head: DocumentHead = {
  title: "Heritage at Stonebridge Community Guide | Summerlin West",
  meta: [
    {
      name: "description",
      content: "Guide to Heritage at Stonebridge: 421 homes, staffed gate, clubhouse, and how to tour with Dr. Jan Duffy. Call (702) 789-6561.",
    },
    { name: "robots", content: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" },
    { property: "og:title", content: "Heritage at Stonebridge Community Guide | Summerlin West" },
    { property: "og:description", content: "Guide to Heritage at Stonebridge: 421 homes, staffed gate, clubhouse, and how to tour with Dr. Jan Duffy. Call (702) 789-6561." },
    { property: "og:image", content: DEFAULT_OG_IMAGE },
    { property: "og:type", content: "website" },
    { property: "og:url", content: `${SITE_ORIGIN}/community-guides/` },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: "Heritage at Stonebridge Community Guide | Summerlin West" },
    { name: "twitter:description", content: "Guide to Heritage at Stonebridge: 421 homes, staffed gate, clubhouse, and how to tour with Dr. Jan Duffy. Call (702) 789-6561." },
  ],
  links: [{ rel: "canonical", href: `${SITE_ORIGIN}/community-guides/` }],
};
