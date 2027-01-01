import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { InnerGuidePage } from "~/components/community/InnerGuidePage";
import { DEFAULT_OG_IMAGE } from "~/config/community";
import { CONTENT_LASTMOD, SITE_ORIGIN } from "~/config/schema";

const faqs = [
  {
    question: "Is Heritage a retirement community?",
    answer: "Heritage at Stonebridge is an age-qualified 55+ community. Confirm the current rule in the HOA documents. Call (702) 789-6561.",
  },
  {
    question: "Where is the office?",
    answer: "930 Silverfir Court, Suite B, Las Vegas, NV 89138. Phone (702) 789-6561. Open daily, 8:00 AM–8:00 PM.",
  },
] as const;

const sections = [
  {
    heading: "What should a 55+ buyer read first?",
    answer: "The CC&Rs, age rule, HOA dues, and rental limits. Those documents control more than a brochure. Dr. Jan Duffy pulls the Heritage packet before you offer.",
  },
  {
    heading: "Where is the clubhouse?",
    answer: "930 Silverfir Court, Suite A, Las Vegas, NV 89138. Pools, fitness, pickleball, and bocce sit at the clubhouse. Hours posted: 7:00 AM–7:00 PM daily.",
  },
  {
    heading: "Where is the brokerage office?",
    answer: "930 Silverfir Court, Suite B, Las Vegas, NV 89138. The HOA clubhouse is Suite A. Phone (702) 789-6561.",
  },
] as const;

const links = [
  { href: "/55-plus-communities/", label: "55+ communities" },
  { href: "/amenities/", label: "Amenities" },
  { href: "/contact/", label: "Contact" },
] as const;

export default component$(() => {
  return (
    <>
      <InnerGuidePage
        eyebrow="55+ · Las Vegas"
        title="Retirement communities in Las Vegas"
        lede="Heritage at Stonebridge is a guard-gated 55+ community in Summerlin West. Call (702) 789-6561 for current listings and HOA rules."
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
          name: "Retirement Communities in Las Vegas | Heritage 55+",
          url: `${SITE_ORIGIN}/retirement-communities-las-vegas/`,
          dateModified: CONTENT_LASTMOD,
          isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
        })}
      />
    </>
  );
});

export const head: DocumentHead = {
  title: "Retirement Communities in Las Vegas | Heritage 55+",
  meta: [
    {
      name: "description",
      content: "Retirement and 55+ communities in Las Vegas, including Heritage at Stonebridge. Call (702) 789-6561 for current listings and HOA rules.",
    },
    { name: "robots", content: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" },
    { property: "og:title", content: "Retirement Communities in Las Vegas | Heritage 55+" },
    { property: "og:description", content: "Retirement and 55+ communities in Las Vegas, including Heritage at Stonebridge. Call (702) 789-6561 for current listings and HOA rules." },
    { property: "og:image", content: DEFAULT_OG_IMAGE },
    { property: "og:type", content: "website" },
    { property: "og:url", content: `${SITE_ORIGIN}/retirement-communities-las-vegas/` },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: "Retirement Communities in Las Vegas | Heritage 55+" },
    { name: "twitter:description", content: "Retirement and 55+ communities in Las Vegas, including Heritage at Stonebridge. Call (702) 789-6561 for current listings and HOA rules." },
  ],
  links: [{ rel: "canonical", href: `${SITE_ORIGIN}/retirement-communities-las-vegas/` }],
};
