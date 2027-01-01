import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { InnerGuidePage } from "~/components/community/InnerGuidePage";
import { DEFAULT_OG_IMAGE } from "~/config/community";
import { CONTENT_LASTMOD, SITE_ORIGIN } from "~/config/schema";

const faqs = [
  {
    question: "Is Heritage at Stonebridge near Red Rock Canyon?",
    answer: "The community is in Summerlin West, Las Vegas 89138, with Red Rock Canyon as the mountain backdrop. It is not inside the conservation area.",
  },
  {
    question: "Can I get a current listing with a mountain view?",
    answer: "Call (702) 789-6561. View and price depend on the live MLS listing and the specific lot.",
  },
] as const;

const sections = [
  {
    heading: "What views does the community have?",
    answer: "The clubhouse looks toward the Strip and Red Rock. Individual home views vary by lot. Tour the specific house before you write an offer.",
  },
  {
    heading: "Is the home photo a listing photo?",
    answer: "The home photo on this site is a Lennar elevation rendering, not a listing photo. Live listing photos come from the MLS through RealScout.",
  },
  {
    heading: "How do I see a lot in person?",
    answer: "Call or text (702) 789-6561. Visitors check in at the staffed gate. Office: 930 Silverfir Court, Suite B, Las Vegas, NV 89138.",
  },
] as const;

const links = [
  { href: "/red-rock-canyon-communities/", label: "Red Rock Canyon communities" },
  { href: "/amenities/", label: "Amenities" },
  { href: "/buy-heritage-at-stonebridge/", label: "Buy in Heritage" },
] as const;

export default component$(() => {
  return (
    <>
      <InnerGuidePage
        eyebrow="Summerlin West · Red Rock backdrop"
        title="Mountain views at Heritage at Stonebridge"
        lede="Heritage at Stonebridge sits in 89138, west of the Strip, with Red Rock Canyon as the mountain backdrop. Call (702) 789-6561 to tour a home."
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
          name: "Mountain View Homes at Heritage at Stonebridge | Red Rock",
          url: `${SITE_ORIGIN}/mountain-view-homes/`,
          dateModified: CONTENT_LASTMOD,
          isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
        })}
      />
    </>
  );
});

export const head: DocumentHead = {
  title: "Mountain View Homes at Heritage at Stonebridge | Red Rock",
  meta: [
    {
      name: "description",
      content: "Heritage at Stonebridge sits in Summerlin West 89138 with Red Rock Canyon as the mountain backdrop. Call (702) 789-6561 to tour.",
    },
    { name: "robots", content: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" },
    { property: "og:title", content: "Mountain View Homes at Heritage at Stonebridge | Red Rock" },
    { property: "og:description", content: "Heritage at Stonebridge sits in Summerlin West 89138 with Red Rock Canyon as the mountain backdrop. Call (702) 789-6561 to tour." },
    { property: "og:image", content: DEFAULT_OG_IMAGE },
    { property: "og:type", content: "website" },
    { property: "og:url", content: `${SITE_ORIGIN}/mountain-view-homes/` },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: "Mountain View Homes at Heritage at Stonebridge | Red Rock" },
    { name: "twitter:description", content: "Heritage at Stonebridge sits in Summerlin West 89138 with Red Rock Canyon as the mountain backdrop. Call (702) 789-6561 to tour." },
  ],
  links: [{ rel: "canonical", href: `${SITE_ORIGIN}/mountain-view-homes/` }],
};
