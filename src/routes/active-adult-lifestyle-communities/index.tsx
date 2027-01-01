import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { InnerGuidePage } from "~/components/community/InnerGuidePage";
import { DEFAULT_OG_IMAGE } from "~/config/community";
import { CONTENT_LASTMOD, SITE_ORIGIN } from "~/config/schema";

const faqs = [
  {
    question: "Where do residents gather?",
    answer: "The grand clubhouse at 930 Silverfir Court, Suite A holds a lounge, kitchen, meeting rooms, and fitness. Hours posted on the community site: 7:00 AM–7:00 PM daily.",
  },
  {
    question: "Is the gate staffed?",
    answer: "Yes. Visitors check in at the gatehouse. Access is not a shared code.",
  },
] as const;

const sections = [
  {
    heading: "Where do residents gather at Heritage?",
    answer: "The clubhouse sits at 930 Silverfir Court, Suite A with Strip and Red Rock views. The community site lists a lounge, gourmet kitchen, meeting spaces, pools, and courts.",
  },
  {
    heading: "Is the gate staffed for visitors?",
    answer: "Yes. A staffed gatehouse checks visitors. Showings can use QuickPass pre-registration. Call (702) 789-6561 to set a tour.",
  },
  {
    heading: "How do I visit the clubhouse and a home?",
    answer: "Call or text (702) 789-6561. Office: 930 Silverfir Court, Suite B, Las Vegas, NV 89138. Open daily, 8:00 AM–8:00 PM.",
  },
] as const;

const links = [
  { href: "/amenities/", label: "Amenities" },
  { href: "/gated-communities/", label: "Staffed gate" },
  { href: "/contact/", label: "Contact" },
] as const;

export default component$(() => {
  return (
    <>
      <InnerGuidePage
        eyebrow="Clubhouse life · 55+"
        title="Active adult living at Heritage at Stonebridge"
        lede="Clubhouse, pools, pickleball, bocce, and a staffed gate. Call (702) 789-6561 to tour."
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
