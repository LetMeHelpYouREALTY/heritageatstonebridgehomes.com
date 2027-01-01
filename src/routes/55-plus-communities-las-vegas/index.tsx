import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { InnerGuidePage } from "~/components/community/InnerGuidePage";
import { DEFAULT_OG_IMAGE } from "~/config/community";
import { CONTENT_LASTMOD, SITE_ORIGIN } from "~/config/schema";

const faqs = [
  {
    question: "What 55+ communities are often compared?",
    answer: "Heritage at Stonebridge, Sun City Summerlin, Siena, and Del Webb communities. Confirm current names and HOA rules.",
  },
  {
    question: "How do I choose?",
    answer: "Match age rules, monthly costs from current documents, floor plan, and commute. Call (702) 789-6561.",
  },
] as const;

const sections = [
  {
    heading: "What should stay off a ranking page?",
    answer: "Unsourced #1 claims, star ratings, and invented prices.",
  },
  {
    heading: "What can be stated for Heritage?",
    answer: "421 single-story homes, staffed gate, clubhouse amenities, ZIP 89138.",
  },
  {
    heading: "How do I visit?",
    answer: "Call (702) 789-6561.",
  },
] as const;

const links = [
  { href: "/best-55-plus-communities-las-vegas/", label: "Compare 55+ communities" },
  { href: "/55-plus-communities/", label: "55+ overview" },
  { href: "/contact/", label: "Contact" },
] as const;

export default component$(() => {
  return (
    <>
      <InnerGuidePage
        eyebrow="Las Vegas 55+ guide"
        title="55+ communities in Las Vegas"
        lede="Use sourced facts, not rankings. Heritage at Stonebridge is a guard-gated 55+ community in Summerlin West. Call (702) 789-6561."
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
          name: "55+ Communities in Las Vegas | Active Adult Guide",
          url: `${SITE_ORIGIN}/55-plus-communities-las-vegas/`,
          dateModified: CONTENT_LASTMOD,
          isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
        })}
      />
    </>
  );
});

export const head: DocumentHead = {
  title: "55+ Communities in Las Vegas | Active Adult Guide",
  meta: [
    {
      name: "description",
      content: "Guide to 55+ communities in Las Vegas, including Heritage at Stonebridge. Call (702) 789-6561.",
    },
    { name: "robots", content: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" },
    { property: "og:title", content: "55+ Communities in Las Vegas | Active Adult Guide" },
    { property: "og:description", content: "Guide to 55+ communities in Las Vegas, including Heritage at Stonebridge. Call (702) 789-6561." },
    { property: "og:image", content: DEFAULT_OG_IMAGE },
    { property: "og:type", content: "website" },
    { property: "og:url", content: `${SITE_ORIGIN}/55-plus-communities-las-vegas/` },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: "55+ Communities in Las Vegas | Active Adult Guide" },
    { name: "twitter:description", content: "Guide to 55+ communities in Las Vegas, including Heritage at Stonebridge. Call (702) 789-6561." },
  ],
  links: [{ rel: "canonical", href: `${SITE_ORIGIN}/55-plus-communities-las-vegas/` }],
};
