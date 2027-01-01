import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { InnerGuidePage } from "~/components/community/InnerGuidePage";
import { business } from "~/config/business";
import { DEFAULT_OG_IMAGE } from "~/config/community";
import { CONTENT_LASTMOD, SITE_ORIGIN } from "~/config/schema";

const faqs = [
  {
    question: "Does this site publish a star rating?",
    answer: "No. Read the current Google reviews. This site does not invent AggregateRating markup.",
  },
  {
    question: "How do I contact the office?",
    answer: "Call or text (702) 789-6561. Open daily, 8:00 AM–8:00 PM.",
  },
] as const;

const sections = [
  {
    heading: "Where are the reviews?",
    answer: "Open the Google reviews for this office. The Google Business Profile name is Heritage Stonebridge | Homes By Dr. Jan Duffy. Phone (702) 789-6561. Address Crossbridge Dr, Las Vegas, NV 89138.",
  },
  {
    heading: "Why are there no quoted testimonials here?",
    answer: "Quoted reviews go stale and can be incomplete. The live Google profile is the source. This site does not invent star ratings.",
  },
  {
    heading: "How do I leave a review?",
    answer: "Use the Google reviews link for this office after you work with Dr. Jan Duffy. Call (702) 789-6561 with questions.",
  },
] as const;

const links = [
  { href: "/about/", label: "About Dr. Jan Duffy" },
  { href: "/contact/", label: "Contact" },
  { href: "/", label: "Heritage at Stonebridge homes" },
] as const;

export default component$(() => {
  return (
    <>
      <InnerGuidePage
        eyebrow="Google reviews · Heritage Stonebridge"
        title="Google reviews for Dr. Jan Duffy"
        lede="Read current Google reviews for Heritage Stonebridge | Homes By Dr. Jan Duffy. This site does not invent testimonials or star ratings."
        faqs={faqs}
        sections={sections}
        links={links}
        showListings={false}
      />
      
        <section class="bg-hsb-cream py-12">
          <div class="lux-wrap">
            <a href={business.reviewsUrl} target="_blank" rel="noopener noreferrer" class="lux-btn">
              View Google Reviews
            </a>
          </div>
        </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: "Heritage at Stonebridge Reviews | Google Reviews for Dr. Jan Duffy",
          url: `${SITE_ORIGIN}/testimonials/`,
          dateModified: CONTENT_LASTMOD,
          isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
        })}
      />
    </>
  );
});

export const head: DocumentHead = {
  title: "Heritage at Stonebridge Reviews | Google Reviews for Dr. Jan Duffy",
  meta: [
    {
      name: "description",
      content: "Read current Google reviews for Heritage Stonebridge | Homes By Dr. Jan Duffy. This site does not invent testimonials or star ratings. Call (702) 789-6561.",
    },
    { name: "robots", content: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" },
    { property: "og:title", content: "Heritage at Stonebridge Reviews | Google Reviews for Dr. Jan Duffy" },
    { property: "og:description", content: "Read current Google reviews for Heritage Stonebridge | Homes By Dr. Jan Duffy. This site does not invent testimonials or star ratings. Call (702) 789-6561." },
    { property: "og:image", content: DEFAULT_OG_IMAGE },
    { property: "og:type", content: "website" },
    { property: "og:url", content: `${SITE_ORIGIN}/testimonials/` },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: "Heritage at Stonebridge Reviews | Google Reviews for Dr. Jan Duffy" },
    { name: "twitter:description", content: "Read current Google reviews for Heritage Stonebridge | Homes By Dr. Jan Duffy. This site does not invent testimonials or star ratings. Call (702) 789-6561." },
  ],
  links: [{ rel: "canonical", href: `${SITE_ORIGIN}/testimonials/` }],
};
