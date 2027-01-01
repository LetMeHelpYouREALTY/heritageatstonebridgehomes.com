import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { InnerGuidePage } from "~/components/community/InnerGuidePage";
import { DEFAULT_OG_IMAGE } from "~/config/community";
import { CONTENT_LASTMOD, SITE_ORIGIN } from "~/config/schema";

const faqs = [
  {
    question: "What ZIP code is Heritage at Stonebridge?",
    answer: "Heritage at Stonebridge is in Las Vegas ZIP 89138.",
  },
  {
    question: "Who is the realtor on this site?",
    answer: "Dr. Jan Duffy, REALTOR®, license S.0197614.LLC. Call (702) 789-6561.",
  },
] as const;

const sections = [
  {
    heading: "Where is Heritage at Stonebridge?",
    answer: "The community is in Summerlin West, Las Vegas, ZIP 89138. Dr. Jan Duffy's office is Crossbridge Dr, Las Vegas, NV 89138.",
  },
  {
    heading: "What is the clubhouse address?",
    answer: "The HOA clubhouse is at 930 Silverfir Ct, Las Vegas, NV 89138. That is the association building, not the brokerage office.",
  },
  {
    heading: "How many homes are in the community?",
    answer: "The community site lists 421 single-story Lennar homes with a staffed gate and an on-site clubhouse.",
  },
] as const;

const links = [
  { href: "/amenities/", label: "Amenities" },
  { href: "/about/", label: "About Dr. Jan Duffy" },
  { href: "/summerlin-homes/", label: "Summerlin homes" },
] as const;

export default component$(() => {
  return (
    <>
      <InnerGuidePage
        eyebrow="Neighborhood facts · 89138"
        title="Heritage at Stonebridge neighborhood insights"
        lede="Heritage at Stonebridge is a guard-gated 55+ Lennar community with 421 single-story homes in Summerlin West. Call (702) 789-6561."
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
          name: "Heritage at Stonebridge Neighborhood Insights | 89138",
          url: `${SITE_ORIGIN}/neighborhood-insights/`,
          dateModified: CONTENT_LASTMOD,
          isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
        })}
      />
    </>
  );
});

export const head: DocumentHead = {
  title: "Heritage at Stonebridge Neighborhood Insights | 89138",
  meta: [
    {
      name: "description",
      content: "Facts about Heritage at Stonebridge in Summerlin West 89138: 421 homes, staffed gate, clubhouse at 930 Silverfir Ct. Call (702) 789-6561.",
    },
    { name: "robots", content: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" },
    { property: "og:title", content: "Heritage at Stonebridge Neighborhood Insights | 89138" },
    { property: "og:description", content: "Facts about Heritage at Stonebridge in Summerlin West 89138: 421 homes, staffed gate, clubhouse at 930 Silverfir Ct. Call (702) 789-6561." },
    { property: "og:image", content: DEFAULT_OG_IMAGE },
    { property: "og:type", content: "website" },
    { property: "og:url", content: `${SITE_ORIGIN}/neighborhood-insights/` },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: "Heritage at Stonebridge Neighborhood Insights | 89138" },
    { name: "twitter:description", content: "Facts about Heritage at Stonebridge in Summerlin West 89138: 421 homes, staffed gate, clubhouse at 930 Silverfir Ct. Call (702) 789-6561." },
  ],
  links: [{ rel: "canonical", href: `${SITE_ORIGIN}/neighborhood-insights/` }],
};
