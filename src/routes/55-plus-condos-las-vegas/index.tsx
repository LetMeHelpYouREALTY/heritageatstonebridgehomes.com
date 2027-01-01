import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { InnerGuidePage } from "~/components/community/InnerGuidePage";
import { DEFAULT_OG_IMAGE } from "~/config/community";
import { CONTENT_LASTMOD, SITE_ORIGIN } from "~/config/schema";

const faqs = [
  {
    question: "Are Heritage homes condos?",
    answer: "The community site lists 421 single-story Lennar homes. Confirm the legal description on the MLS sheet for a specific listing. Call (702) 789-6561.",
  },
  {
    question: "Can you help find a 55+ condo?",
    answer: "Yes. Call (702) 789-6561 with the area and the HOA budget from current documents. This office is at 930 Silverfir Court, Suite B, Las Vegas, NV 89138.",
  },
] as const;

const sections = [
  {
    heading: "What does Heritage offer instead of a condo tower?",
    answer: "Published plans start at 1,232 sq ft in the Cromwell collection and run through Evander homes listed at 2,515–2,873 sq ft. The community has a staffed gate and a clubhouse, not a high-rise lobby.",
  },
  {
    heading: "What HOA costs apply to a 55+ condo or home?",
    answer: "Use the current association documents for the property you are considering. This page does not invent dues for Heritage or for any condo community.",
  },
  {
    heading: "How do I tour a single-story Heritage home?",
    answer: "Call or text (702) 789-6561. Visitors check in at the staffed gatehouse. Ask for the floor plan and the HOA packet on the same visit.",
  },
] as const;

const links = [
  { href: "/luxury-homes/", label: "Heritage homes" },
  { href: "/55-plus-communities-las-vegas-for-sale/", label: "55+ homes for sale" },
  { href: "/contact/", label: "Contact" },
] as const;

export default component$(() => {
  return (
    <>
      <InnerGuidePage
        eyebrow="55+ homes · Las Vegas"
        title="55+ condos and homes in Las Vegas"
        lede="Heritage at Stonebridge lists single-story homes, not a condo tower. Call (702) 789-6561 if you want a 55+ condo elsewhere in Las Vegas."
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
          name: "55+ Condos in Las Vegas | Heritage at Stonebridge Homes",
          url: `${SITE_ORIGIN}/55-plus-condos-las-vegas/`,
          dateModified: CONTENT_LASTMOD,
          isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
        })}
      />
    </>
  );
});

export const head: DocumentHead = {
  title: "55+ Condos in Las Vegas | Heritage at Stonebridge Homes",
  meta: [
    {
      name: "description",
      content: "55+ condos and single-story homes in Las Vegas. Heritage at Stonebridge lists single-story Lennar homes. Call (702) 789-6561.",
    },
    { name: "robots", content: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" },
    { property: "og:title", content: "55+ Condos in Las Vegas | Heritage at Stonebridge Homes" },
    { property: "og:description", content: "55+ condos and single-story homes in Las Vegas. Heritage at Stonebridge lists single-story Lennar homes. Call (702) 789-6561." },
    { property: "og:image", content: DEFAULT_OG_IMAGE },
    { property: "og:type", content: "website" },
    { property: "og:url", content: `${SITE_ORIGIN}/55-plus-condos-las-vegas/` },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: "55+ Condos in Las Vegas | Heritage at Stonebridge Homes" },
    { name: "twitter:description", content: "55+ condos and single-story homes in Las Vegas. Heritage at Stonebridge lists single-story Lennar homes. Call (702) 789-6561." },
  ],
  links: [{ rel: "canonical", href: `${SITE_ORIGIN}/55-plus-condos-las-vegas/` }],
};
