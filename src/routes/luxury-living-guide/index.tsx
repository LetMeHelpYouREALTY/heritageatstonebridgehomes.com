import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { InnerGuidePage } from "~/components/community/InnerGuidePage";
import { DEFAULT_OG_IMAGE } from "~/config/community";
import { CONTENT_LASTMOD, SITE_ORIGIN } from "~/config/schema";

const faqs = [
  {
    question: "Is Heritage at Stonebridge a 55+ community?",
    answer: "Yes. Heritage at Stonebridge is an age-qualified 55+ Lennar community in Summerlin West, Las Vegas 89138.",
  },
  {
    question: "Where do I call?",
    answer: "Call or text (702) 789-6561. Office: Crossbridge Dr, Las Vegas, NV 89138.",
  },
] as const;

const sections = [
  {
    heading: "How does the gate work?",
    answer: "A staffed gatehouse checks visitors. Access is not a shared code. Showings can use QuickPass or a temporary gate code.",
  },
  {
    heading: "What is at the clubhouse?",
    answer: "The clubhouse at 930 Silverfir Ct holds pools, a hot tub, fitness rooms, pickleball, bocce, and a fire-pit lawn. Confirm current hours with the HOA.",
  },
  {
    heading: "Who helps with a purchase or sale?",
    answer: "Dr. Jan Duffy, REALTOR® with Berkshire Hathaway HomeServices Nevada Properties, works with buyers and sellers inside Heritage at Stonebridge. Office hours: Open daily, 8:00 AM–8:00 PM.",
  },
] as const;

const links = [
  { href: "/amenities/", label: "Clubhouse amenities" },
  { href: "/about/", label: "About Dr. Jan Duffy" },
  { href: "/contact/", label: "Contact" },
] as const;

export default component$(() => {
  return (
    <>
      <InnerGuidePage
        eyebrow="Living guide · Summerlin West"
        title="Living in Heritage at Stonebridge"
        lede="Residents use a staffed gate, a clubhouse with pools and fitness, and courts inside the community. Call (702) 789-6561 to tour."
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
          name: "Heritage at Stonebridge Living Guide | Summerlin West 55+",
          url: `${SITE_ORIGIN}/luxury-living-guide/`,
          dateModified: CONTENT_LASTMOD,
          isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
        })}
      />
    </>
  );
});

export const head: DocumentHead = {
  title: "Heritage at Stonebridge Living Guide | Summerlin West 55+",
  meta: [
    {
      name: "description",
      content: "How daily life works inside Heritage at Stonebridge: staffed gate, clubhouse, pools, fitness, pickleball, and bocce. Call (702) 789-6561.",
    },
    { name: "robots", content: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" },
    { property: "og:title", content: "Heritage at Stonebridge Living Guide | Summerlin West 55+" },
    { property: "og:description", content: "How daily life works inside Heritage at Stonebridge: staffed gate, clubhouse, pools, fitness, pickleball, and bocce. Call (702) 789-6561." },
    { property: "og:image", content: DEFAULT_OG_IMAGE },
    { property: "og:type", content: "website" },
    { property: "og:url", content: `${SITE_ORIGIN}/luxury-living-guide/` },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: "Heritage at Stonebridge Living Guide | Summerlin West 55+" },
    { name: "twitter:description", content: "How daily life works inside Heritage at Stonebridge: staffed gate, clubhouse, pools, fitness, pickleball, and bocce. Call (702) 789-6561." },
  ],
  links: [{ rel: "canonical", href: `${SITE_ORIGIN}/luxury-living-guide/` }],
};
