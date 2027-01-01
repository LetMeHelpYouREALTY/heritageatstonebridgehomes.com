import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { InnerGuidePage } from "~/components/community/InnerGuidePage";
import { DEFAULT_OG_IMAGE } from "~/config/community";
import { CONTENT_LASTMOD, SITE_ORIGIN } from "~/config/schema";

const faqs = [
  {
    question: "What amenities are on site?",
    answer: "The community site lists pools, fitness, pickleball, bocce, and a staffed gate. See the amenities page for photos.",
  },
  {
    question: "Who runs the clubhouse?",
    answer: "The HOA. Clubhouse phone (725) 204-7908. Brokerage questions go to (702) 789-6561.",
  },
] as const;

const sections = [
  {
    heading: "Where do residents gather?",
    answer: "Clubhouse at 930 Silverfir Ct, with lounge, fitness, and pool areas.",
  },
  {
    heading: "Is the gate staffed?",
    answer: "Yes. Visitors check in. It is not a shared gate code.",
  },
  {
    heading: "How do I visit?",
    answer: "Call (702) 789-6561 to schedule with Dr. Jan Duffy.",
  },
] as const;

const links = [
  { href: "/amenities/", label: "Amenities" },
  { href: "/active-adult-communities/", label: "Active adult communities" },
  { href: "/contact/", label: "Contact" },
] as const;

export default component$(() => {
  return (
    <>
      <InnerGuidePage
        eyebrow="Active adult · Summerlin West"
        title="Active adult lifestyle communities"
        lede="Heritage at Stonebridge lists clubhouse amenities including pools, fitness, pickleball, and bocce. Call (702) 789-6561 to tour."
        faqs={faqs}
        sections={sections}
        links={links}
        showListings={false}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: "Active Adult Communities in Las Vegas | Heritage",
          url: `${SITE_ORIGIN}/active-adult-lifestyle-communities/`,
          dateModified: CONTENT_LASTMOD,
          isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
        })}
      />
    </>
  );
});

export const head: DocumentHead = {
  title: "Active Adult Communities in Las Vegas | Heritage",
  meta: [
    {
      name: "description",
      content: "Active adult living at Heritage at Stonebridge: clubhouse, pools, pickleball, bocce, and a staffed gate. Call (702) 789-6561.",
    },
    { name: "robots", content: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" },
    { property: "og:title", content: "Active Adult Communities in Las Vegas | Heritage" },
    { property: "og:description", content: "Active adult living at Heritage at Stonebridge: clubhouse, pools, pickleball, bocce, and a staffed gate. Call (702) 789-6561." },
    { property: "og:image", content: DEFAULT_OG_IMAGE },
    { property: "og:type", content: "website" },
    { property: "og:url", content: `${SITE_ORIGIN}/active-adult-lifestyle-communities/` },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: "Active Adult Communities in Las Vegas | Heritage" },
    { name: "twitter:description", content: "Active adult living at Heritage at Stonebridge: clubhouse, pools, pickleball, bocce, and a staffed gate. Call (702) 789-6561." },
  ],
  links: [{ rel: "canonical", href: `${SITE_ORIGIN}/active-adult-lifestyle-communities/` }],
};
