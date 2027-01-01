import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { InnerGuidePage } from "~/components/community/InnerGuidePage";
import { DEFAULT_OG_IMAGE } from "~/config/community";
import { CONTENT_LASTMOD, SITE_ORIGIN } from "~/config/schema";

const faqs = [
  {
    question: "What makes the community gated?",
    answer: "A staffed gatehouse checks visitors. The community site describes round-the-clock access control. It is not a shared code.",
  },
  {
    question: "What amenities are listed?",
    answer: "Heated pools, fitness, clubhouse, pickleball, bocce, trails, and the staffed gate.",
  },
] as const;

const sections = [
  {
    heading: "What makes Heritage gated?",
    answer: "The community site describes a staffed gatehouse with round-the-clock access control. Visitors check in. Showings can use QuickPass.",
  },
  {
    heading: "What amenities are listed for these 55+ homes?",
    answer: "Heated pools, a hot tub, fitness, a grand clubhouse, pickleball, bocce, and walking paths. Clubhouse: 930 Silverfir Court, Suite A.",
  },
  {
    heading: "How do I tour?",
    answer: "Call (702) 789-6561. Office: 930 Silverfir Court, Suite B, Las Vegas, NV 89138. Open daily, 8:00 AM–8:00 PM.",
  },
] as const;

const links = [
  { href: "/luxury-homes/", label: "Heritage homes" },
  { href: "/amenities/", label: "Amenities" },
  { href: "/contact/", label: "Contact" },
] as const;

export default component$(() => {
  return (
    <>
      <InnerGuidePage
        eyebrow="55+ homes · Summerlin West"
        title="55+ homes in Las Vegas"
        lede="Heritage at Stonebridge lists single-story Lennar homes with a staffed gate and clubhouse. Call (702) 789-6561. No invented prices."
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
          name: "55+ Homes in Las Vegas | Heritage at Stonebridge",
          url: `${SITE_ORIGIN}/luxury-retirement-communities-las-vegas/`,
          dateModified: CONTENT_LASTMOD,
          isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
        })}
      />
    </>
  );
});

export const head: DocumentHead = {
  title: "55+ Homes in Las Vegas | Heritage at Stonebridge",
  meta: [
    {
      name: "description",
      content: "55+ homes at Heritage at Stonebridge in Summerlin West 89138. Staffed gate and clubhouse. Call (702) 789-6561.",
    },
    { name: "robots", content: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" },
    { property: "og:title", content: "55+ Homes in Las Vegas | Heritage at Stonebridge" },
    { property: "og:description", content: "55+ homes at Heritage at Stonebridge in Summerlin West 89138. Staffed gate and clubhouse. Call (702) 789-6561." },
    { property: "og:image", content: DEFAULT_OG_IMAGE },
    { property: "og:type", content: "website" },
    { property: "og:url", content: `${SITE_ORIGIN}/luxury-retirement-communities-las-vegas/` },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: "55+ Homes in Las Vegas | Heritage at Stonebridge" },
    { name: "twitter:description", content: "55+ homes at Heritage at Stonebridge in Summerlin West 89138. Staffed gate and clubhouse. Call (702) 789-6561." },
  ],
  links: [{ rel: "canonical", href: `${SITE_ORIGIN}/luxury-retirement-communities-las-vegas/` }],
};
