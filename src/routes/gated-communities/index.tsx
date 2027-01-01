import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { InnerGuidePage } from "~/components/community/InnerGuidePage";
import { DEFAULT_OG_IMAGE } from "~/config/community";
import { CONTENT_LASTMOD, SITE_ORIGIN } from "~/config/schema";

const faqs = [
  {
    question: "Is Heritage at Stonebridge guard-gated?",
    answer: "Yes. The community site describes round-the-clock access control with a staffed gatehouse. Visitors check in. It is not a shared gate code.",
  },
  {
    question: "How do I schedule a showing?",
    answer: "Call or text (702) 789-6561. Guests can be pre-registered. Temporary gate codes can be issued for showings.",
  },
] as const;

const sections = [
  {
    heading: "How does entry work at Heritage?",
    answer: "The community site describes a staffed gatehouse. Visitors check in. Showings can use QuickPass or a temporary gate code for buyers, photographers, and inspectors.",
  },
  {
    heading: "Is the gated community 55+?",
    answer: "Yes. Heritage at Stonebridge is an age-qualified 55+ Lennar community with 421 single-story homes in Summerlin West, ZIP 89138.",
  },
  {
    heading: "Where do I meet for a gated-community tour?",
    answer: "Call (702) 789-6561 for showing instructions. Office: Crossbridge Dr, Las Vegas, NV 89138. Open daily, 8:00 AM–8:00 PM.",
  },
] as const;

const links = [
  { href: "/amenities/", label: "Amenities" },
  { href: "/buy-heritage-at-stonebridge/", label: "Buy" },
  { href: "/contact/", label: "Contact" },
] as const;

export default component$(() => {
  return (
    <>
      <InnerGuidePage
        eyebrow="Staffed gate · Summerlin West"
        title="The staffed gate at Heritage at Stonebridge"
        lede="A gatehouse checks visitors. Access is not a shared code. Call (702) 789-6561 to set a tour."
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
          name: "Gated Heritage at Stonebridge | Staffed Gate in Summerlin West",
          url: `${SITE_ORIGIN}/gated-communities/`,
          dateModified: CONTENT_LASTMOD,
          isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
        })}
      />
    </>
  );
});

export const head: DocumentHead = {
  title: "Gated Heritage at Stonebridge | Staffed Gate in Summerlin West",
  meta: [
    {
      name: "description",
      content: "Heritage at Stonebridge uses a staffed gatehouse, not a shared code. Call (702) 789-6561 to tour homes in this Summerlin West 55+ community.",
    },
    { name: "robots", content: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" },
    { property: "og:title", content: "Gated Heritage at Stonebridge | Staffed Gate in Summerlin West" },
    { property: "og:description", content: "Heritage at Stonebridge uses a staffed gatehouse, not a shared code. Call (702) 789-6561 to tour homes in this Summerlin West 55+ community." },
    { property: "og:image", content: DEFAULT_OG_IMAGE },
    { property: "og:type", content: "website" },
    { property: "og:url", content: `${SITE_ORIGIN}/gated-communities/` },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: "Gated Heritage at Stonebridge | Staffed Gate in Summerlin West" },
    { name: "twitter:description", content: "Heritage at Stonebridge uses a staffed gatehouse, not a shared code. Call (702) 789-6561 to tour homes in this Summerlin West 55+ community." },
  ],
  links: [{ rel: "canonical", href: `${SITE_ORIGIN}/gated-communities/` }],
};
