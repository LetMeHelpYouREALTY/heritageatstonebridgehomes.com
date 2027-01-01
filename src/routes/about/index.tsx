import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { BreadcrumbNav } from "~/components/community/BreadcrumbNav";
import { ContactStrip } from "~/components/community/ContactStrip";
import { SitePhoto } from "~/components/media/SitePhoto";
import { business } from "~/config/business";
import { DEFAULT_OG_IMAGE, breadcrumbJsonLd, faqJsonLd } from "~/config/community";
import { media } from "~/config/media";
import { CONTENT_LASTMOD, SITE_ORIGIN, pageUrl } from "~/config/schema";

const faqs = [
  {
    question: "Who is Dr. Jan Duffy?",
    answer: `Dr. Jan Duffy is a Nevada REALTOR® with ${business.broker}, license ${business.license}. She works with buyers and sellers in Heritage at Stonebridge, Summerlin West, Las Vegas 89138.`,
  },
  {
    question: "What is Dr. Jan Duffy's license number?",
    answer: `Dr. Jan Duffy's Nevada real estate license is ${business.license}.`,
  },
  {
    question: "How do I reach Dr. Jan Duffy?",
    answer: `Call or text ${business.telephoneDisplay}. Office: ${business.addressDisplay}. Hours: ${business.hoursDisplay}.`,
  },
] as const;

const faqScript = faqJsonLd(faqs);
const crumbScript = breadcrumbJsonLd([
  { name: "Heritage at Stonebridge homes", item: `${SITE_ORIGIN}/` },
  { name: "About Dr. Jan Duffy", item: pageUrl("/about") },
]);
const pageScript = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  name: "About Dr. Jan Duffy | Heritage at Stonebridge Realtor",
  url: pageUrl("/about"),
  dateModified: CONTENT_LASTMOD,
  mainEntity: { "@id": `${SITE_ORIGIN}/#person` },
});

export const head: DocumentHead = {
  title: "About Dr. Jan Duffy | Heritage at Stonebridge Realtor",
  meta: [
    {
      name: "description",
      content: `Meet Dr. Jan Duffy, REALTOR® with ${business.broker}, license ${business.license}. Heritage at Stonebridge, Summerlin West. Call ${business.telephoneDisplay}.`,
    },
    { property: "og:title", content: "About Dr. Jan Duffy | Heritage at Stonebridge Realtor" },
    {
      property: "og:description",
      content: `Dr. Jan Duffy, REALTOR®, license ${business.license}. Call ${business.telephoneDisplay}.`,
    },
    { property: "og:type", content: "profile" },
    { property: "og:url", content: `${SITE_ORIGIN}/about/` },
    { property: "og:image", content: `${SITE_ORIGIN}${media.agent.fallback}` },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "robots", content: "index, follow" },
  ],
  links: [{ rel: "canonical", href: `${SITE_ORIGIN}/about/` }],
};

export default component$(() => {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={faqScript} />
      <script type="application/ld+json" dangerouslySetInnerHTML={crumbScript} />
      <script type="application/ld+json" dangerouslySetInnerHTML={pageScript} />
      <BreadcrumbNav current="About Dr. Jan Duffy" />
      <section class="relative min-h-[52vh] overflow-hidden bg-hsb-dark text-white">
        <SitePhoto
          src={media.clubhouseLounge.src}
          alt={media.clubhouseLounge.alt}
          width={media.clubhouseLounge.width}
          height={media.clubhouseLounge.height}
          priority
          class="absolute inset-0 h-full w-full object-cover"
        />
        <div class="absolute inset-0 bg-hsb-dark/70" />
        <div class="lux-wrap relative py-20">
          <p class="text-xs font-semibold uppercase tracking-[0.22em] text-hsb-accent-light">
            {business.name}
          </p>
          <h1 class="mt-4 font-display text-5xl text-white">About Dr. Jan Duffy</h1>
          <p class="mt-4 max-w-2xl text-lg text-hsb-sand">
            REALTOR® with {business.broker}. License {business.license}. Licensed since 2008.
          </p>
        </div>
      </section>

      <section class="bg-hsb-cream py-16">
        <div class="lux-wrap grid items-center gap-10 lg:grid-cols-2">
          <SitePhoto
            src={media.agent.src}
            alt={media.agent.alt}
            width={media.agent.width}
            height={media.agent.height}
            class="mx-auto h-96 w-96 object-cover"
          />
          <div>
            <h2 class="font-display text-4xl text-hsb-dark">Heritage at Stonebridge realtor</h2>
            <p class="mt-4 text-lg text-hsb-text">
              Dr. Jan Duffy helps buyers and sellers inside Heritage at Stonebridge. She pulls MLS
              comps from this community, tours homes through the staffed gate, and answers HOA
              questions with the current documents.
            </p>
            <p class="mt-4 text-hsb-text">
              Office: {business.addressDisplay}. {business.hoursDisplay}. Phone{" "}
              {business.telephoneDisplay}.
            </p>
            <a href={business.telephoneHref} class="lux-btn mt-6">
              Call {business.telephoneDisplay}
            </a>
          </div>
        </div>
      </section>

      <section class="bg-white py-16">
        <div class="lux-wrap max-w-4xl space-y-6">
          <h2 class="font-display text-4xl text-hsb-dark">Questions about Dr. Jan Duffy</h2>
          {faqs.map((item) => (
            <article key={item.question} class="border border-hsb-border p-6">
              <h3 class="font-display text-2xl text-hsb-dark">{item.question}</h3>
              <p class="mt-2 text-hsb-text">{item.answer}</p>
            </article>
          ))}
        </div>
      </section>

      <ContactStrip />
    </>
  );
});
