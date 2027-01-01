import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { BreadcrumbNav } from "~/components/community/BreadcrumbNav";
import { ContactStrip } from "~/components/community/ContactStrip";
import { SitePhoto } from "~/components/media/SitePhoto";
import { business } from "~/config/business";
import { breadcrumbJsonLd, faqJsonLd } from "~/config/community";
import { media } from "~/config/media";
import { CONTENT_LASTMOD, SITE_ORIGIN, pageUrl } from "~/config/schema";

const faqs = [
  {
    question: "What is Dr. Jan Duffy's phone number?",
    answer: `Call or text ${business.telephoneDisplay}.`,
  },
  {
    question: "What are the office hours?",
    answer: `${business.hoursDisplay}.`,
  },
  {
    question: "Where is the office?",
    answer: `${business.name} is at ${business.addressDisplay}.`,
  },
] as const;

const faqScript = faqJsonLd(faqs);
const crumbScript = breadcrumbJsonLd([
  { name: "Heritage at Stonebridge homes", item: `${SITE_ORIGIN}/` },
  { name: "Contact Dr. Jan Duffy", item: pageUrl("/contact") },
]);
const pageScript = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: "Contact Dr. Jan Duffy | Heritage at Stonebridge Realtor",
  url: pageUrl("/contact"),
  dateModified: CONTENT_LASTMOD,
  about: { "@id": `${SITE_ORIGIN}/#localbusiness` },
});

export const head: DocumentHead = {
  title: "Contact Dr. Jan Duffy | Heritage at Stonebridge Realtor",
  meta: [
    {
      name: "description",
      content: `Contact ${business.name} at ${business.addressDisplay}. Call ${business.telephoneDisplay}. ${business.hoursDisplay}.`,
    },
    { property: "og:title", content: "Contact Dr. Jan Duffy | Heritage at Stonebridge Realtor" },
    { property: "og:url", content: `${SITE_ORIGIN}/contact/` },
    { property: "og:image", content: `${SITE_ORIGIN}${media.og.src}` },
    { name: "robots", content: "index, follow" },
  ],
  links: [{ rel: "canonical", href: `${SITE_ORIGIN}/contact/` }],
};

export default component$(() => {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={faqScript} />
      <script type="application/ld+json" dangerouslySetInnerHTML={crumbScript} />
      <script type="application/ld+json" dangerouslySetInnerHTML={pageScript} />
      <BreadcrumbNav current="Contact Dr. Jan Duffy" />
      <section class="relative min-h-[48vh] overflow-hidden bg-hsb-dark text-white">
        <SitePhoto
          src={media.gate.src}
          alt={media.gate.alt}
          width={media.gate.width}
          height={media.gate.height}
          priority
          class="absolute inset-0 h-full w-full object-cover"
        />
        <div class="absolute inset-0 bg-hsb-dark/65" />
        <div class="lux-wrap relative py-20">
          <h1 class="font-display text-5xl text-white">Contact Dr. Jan Duffy</h1>
          <p class="mt-4 max-w-2xl text-lg text-hsb-sand">
            {business.name}. {business.addressDisplay}. Call {business.telephoneDisplay}.
          </p>
        </div>
      </section>

      <section class="bg-hsb-cream py-16">
        <div class="lux-wrap grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <article class="border border-hsb-border bg-white p-6">
            <h2 class="font-display text-2xl text-hsb-dark">Call</h2>
            <a href={business.telephoneHref} class="mt-3 block font-semibold text-hsb-primary">
              {business.telephoneDisplay}
            </a>
          </article>
          <article class="border border-hsb-border bg-white p-6">
            <h2 class="font-display text-2xl text-hsb-dark">Text</h2>
            <a href={business.smsHref} class="mt-3 block font-semibold text-hsb-primary">
              {business.telephoneDisplay}
            </a>
          </article>
          <article class="border border-hsb-border bg-white p-6">
            <h2 class="font-display text-2xl text-hsb-dark">Email</h2>
            <a href={`mailto:${business.email}`} class="mt-3 block break-all text-hsb-primary">
              {business.email}
            </a>
          </article>
          <article class="border border-hsb-border bg-white p-6">
            <h2 class="font-display text-2xl text-hsb-dark">Hours</h2>
            <p class="mt-3 text-hsb-text">{business.hoursDisplay}</p>
          </article>
        </div>
      </section>

      <ContactStrip />

      <section class="bg-white py-16">
        <div class="lux-wrap max-w-4xl space-y-6">
          <h2 class="font-display text-4xl text-hsb-dark">Contact questions</h2>
          {faqs.map((item) => (
            <article key={item.question} class="border border-hsb-border p-6">
              <h3 class="font-display text-2xl text-hsb-dark">{item.question}</h3>
              <p class="mt-2 text-hsb-text">{item.answer}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
});
