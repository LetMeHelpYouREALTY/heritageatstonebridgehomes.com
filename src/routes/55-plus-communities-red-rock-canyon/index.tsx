import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { InnerGuidePage } from "~/components/community/InnerGuidePage";
import { DEFAULT_OG_IMAGE } from "~/config/community";
import { CONTENT_LASTMOD, SITE_ORIGIN } from "~/config/schema";

const faqs = [
  {
    question: "Is Heritage inside Red Rock Canyon?",
    answer: "No. Heritage at Stonebridge is a residential 55+ community in Summerlin West, ZIP 89138. Red Rock Canyon National Conservation Area is the nearby mountain backdrop, not the HOA.",
  },
  {
    question: "Do all homes have a canyon view?",
    answer: "No. The clubhouse looks toward the Strip and Red Rock. Individual home views vary by lot. Tour the specific house before you write an offer.",
  },
] as const;

const sections = [
  {
    heading: "Where is Heritage relative to Red Rock Canyon?",
    answer: "The community is in Summerlin West, west of the Strip, with Red Rock Canyon as the mountain backdrop. The community site lists Red Rock as nearby outdoor recreation. Confirm drive time on the day you tour.",
  },
  {
    heading: "What plans are published for these 55+ homes?",
    answer: "Published plans list Cromwell at 1,232–1,422 sq ft, Stirling at 1,747–2,236 sq ft, and Evander at 2,515–2,873 sq ft. All 421 homes are single-story Lennar houses.",
  },
  {
    heading: "How do I see a home near Red Rock?",
    answer: "Call (702) 789-6561 to schedule the showing first. Gate check-in is required. The office is 930 Silverfir Court, Suite B, Las Vegas, NV 89138.",
  },
] as const;

const links = [
  { href: "/red-rock-canyon-communities/", label: "Red Rock Canyon communities" },
  { href: "/mountain-view-homes/", label: "Mountain view homes" },
  { href: "/amenities/", label: "Amenities" },
] as const;

export default component$(() => {
  return (
    <>
      <InnerGuidePage
        eyebrow="Red Rock · 55+"
        title="55+ homes near Red Rock Canyon"
        lede="Heritage at Stonebridge sits in Summerlin West near Red Rock Canyon. 421 single-story 55+ homes. Call (702) 789-6561."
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
