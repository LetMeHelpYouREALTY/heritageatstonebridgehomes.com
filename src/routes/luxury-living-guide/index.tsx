import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { InnerGuidePage } from "~/components/community/InnerGuidePage";
import { DEFAULT_OG_IMAGE } from "~/config/community";
import { CONTENT_LASTMOD, SITE_ORIGIN } from "~/config/schema";

const faqs = [
  {
    question: "How does the gate work?",
    answer: "Visitors check in at the staffed gatehouse. Residents can pre-register guests. Access is not a shared code.",
  },
  {
    question: "What is at the clubhouse?",
    answer: "Pools, fitness, lounge, kitchen, pickleball, and bocce. Address: 930 Silverfir Court, Suite A, Las Vegas, NV 89138.",
  },
] as const;

const sections = [
  {
    heading: "How does the gate work day to day?",
    answer: "The community site describes a staffed gatehouse. Guests can be pre-registered. Temporary codes cover showings, contractors, and deliveries.",
  },
  {
    heading: "Clubhouse amenities and hours",
    answer: "Heated pools, a hot tub, fitness, a lounge, kitchen, pickleball, and bocce. Hours posted on the community site: 7:00 AM–7:00 PM daily.",
  },
  {
    heading: "Who helps with a purchase or sale?",
    answer: "Dr. Jan Duffy, REALTOR®, license S.0197614.LLC. Office: 930 Silverfir Court, Suite B, Las Vegas, NV 89138. Phone (702) 789-6561.",
  },
] as const;

const links = [
  { href: "/amenities/", label: "Amenities" },
  { href: "/community-guides/", label: "Community guide" },
  { href: "/contact/", label: "Contact" },
] as const;

export default component$(() => {
  return (
    <>
      <InnerGuidePage
        eyebrow="Living guide · Heritage"
        title="Living at Heritage at Stonebridge"
        lede="Staffed gate, clubhouse, and single-story homes in Summerlin West. Call (702) 789-6561."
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
          name: "Living at Heritage at Stonebridge | Summerlin West Guide",
          url: `${SITE_ORIGIN}/luxury-living-guide/`,
          dateModified: CONTENT_LASTMOD,
          isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
        })}
      />
    </>
  );
});

export const head: DocumentHead = {
  title: "Living at Heritage at Stonebridge | Summerlin West Guide",
  meta: [
    {
      name: "description",
      content: "How daily life works at Heritage at Stonebridge: staffed gate, clubhouse, and HOA tools. Call (702) 789-6561.",
    },
    { name: "robots", content: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" },
    { property: "og:title", content: "Living at Heritage at Stonebridge | Summerlin West Guide" },
    { property: "og:description", content: "How daily life works at Heritage at Stonebridge: staffed gate, clubhouse, and HOA tools. Call (702) 789-6561." },
    { property: "og:image", content: DEFAULT_OG_IMAGE },
    { property: "og:type", content: "website" },
    { property: "og:url", content: `${SITE_ORIGIN}/luxury-living-guide/` },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: "Living at Heritage at Stonebridge | Summerlin West Guide" },
    { name: "twitter:description", content: "How daily life works at Heritage at Stonebridge: staffed gate, clubhouse, and HOA tools. Call (702) 789-6561." },
  ],
  links: [{ rel: "canonical", href: `${SITE_ORIGIN}/luxury-living-guide/` }],
};
