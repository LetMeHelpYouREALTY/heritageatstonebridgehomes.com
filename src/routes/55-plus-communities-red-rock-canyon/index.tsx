import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { InnerGuidePage } from "~/components/community/InnerGuidePage";
import { DEFAULT_OG_IMAGE } from "~/config/community";
import { CONTENT_LASTMOD, SITE_ORIGIN } from "~/config/schema";

const faqs = [
  {
    question: "How many homes are in Heritage at Stonebridge?",
    answer: "The community site lists 421 single-story Lennar homes.",
  },
  {
    question: "Is the community finished?",
    answer: "Ask for the current construction and resale status. This page does not publish an unverified completion year.",
  },
] as const;

const sections = [
  {
    heading: "Where is the community relative to Red Rock?",
    answer: "Heritage at Stonebridge is in Summerlin West, ZIP 89138. Red Rock Canyon National Conservation Area is west of the community.",
  },
  {
    heading: "What plans are published?",
    answer: "Cromwell 1,232–1,422 sq ft, Stirling 1,747–2,236 sq ft, and Evander 2,515–2,873 sq ft. List prices change with the MLS.",
  },
  {
    heading: "How do I see a home?",
    answer: "Call (702) 789-6561. Dr. Jan Duffy tours with buyers and reviews HOA documents.",
  },
] as const;

const links = [
  { href: "/mountain-view-homes/", label: "Mountain view homes" },
  { href: "/red-rock-canyon-communities/", label: "Red Rock Canyon communities" },
  { href: "/contact/", label: "Contact" },
] as const;

export default component$(() => {
  return (
    <>
      <InnerGuidePage
        eyebrow="Red Rock Canyon · Summerlin West 89138"
        title="55+ homes near Red Rock Canyon"
        lede="Heritage at Stonebridge is a guard-gated 55+ community in Summerlin West, Las Vegas 89138, with Red Rock Canyon to the west. Call (702) 789-6561."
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
          name: "55+ Homes near Red Rock Canyon | Heritage at Stonebridge",
          url: `${SITE_ORIGIN}/55-plus-communities-red-rock-canyon/`,
          dateModified: CONTENT_LASTMOD,
          isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
        })}
      />
    </>
  );
});

export const head: DocumentHead = {
  title: "55+ Homes near Red Rock Canyon | Heritage at Stonebridge",
  meta: [
    {
      name: "description",
      content: "Heritage at Stonebridge sits in Summerlin West near Red Rock Canyon. 421 single-story 55+ homes. Call (702) 789-6561.",
    },
    { name: "robots", content: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" },
    { property: "og:title", content: "55+ Homes near Red Rock Canyon | Heritage at Stonebridge" },
    { property: "og:description", content: "Heritage at Stonebridge sits in Summerlin West near Red Rock Canyon. 421 single-story 55+ homes. Call (702) 789-6561." },
    { property: "og:image", content: DEFAULT_OG_IMAGE },
    { property: "og:type", content: "website" },
    { property: "og:url", content: `${SITE_ORIGIN}/55-plus-communities-red-rock-canyon/` },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: "55+ Homes near Red Rock Canyon | Heritage at Stonebridge" },
    { name: "twitter:description", content: "Heritage at Stonebridge sits in Summerlin West near Red Rock Canyon. 421 single-story 55+ homes. Call (702) 789-6561." },
  ],
  links: [{ rel: "canonical", href: `${SITE_ORIGIN}/55-plus-communities-red-rock-canyon/` }],
};
