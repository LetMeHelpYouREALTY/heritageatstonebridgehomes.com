import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { AmenityGrid } from "~/components/community/AmenityGrid";
import { BreadcrumbNav } from "~/components/community/BreadcrumbNav";
import { CampaignHero } from "~/components/community/CampaignHero";
import { ContactStrip } from "~/components/community/ContactStrip";
import { SitePhoto } from "~/components/media/SitePhoto";
import { business } from "~/config/business";
import { COMMUNITY_SOURCE, COMMUNITY_VERIFIED, breadcrumbJsonLd, community, faqJsonLd } from "~/config/community";
import { gallery, media } from "~/config/media";
import { CONTENT_LASTMOD, SITE_ORIGIN, pageUrl } from "~/config/schema";

const faqs = [
  {
    question: "Where is the Heritage at Stonebridge clubhouse?",
    answer: `The HOA clubhouse is at ${community.clubhouseDisplay}. That is the association building, not Dr. Jan Duffy's office at ${business.addressDisplay}.`,
  },
  {
    question: "What amenities are at Heritage at Stonebridge?",
    answer:
      "The clubhouse area includes heated pools, a fitness center, pickleball, bocce, a fire-pit lawn, and a staffed gate. Confirm current hours with the HOA.",
  },
  {
    question: "How do visitors enter Heritage at Stonebridge?",
    answer:
      "A staffed gatehouse checks visitors. Access is not a shared gate code. Call (702) 789-6561 to set a tour.",
  },
] as const;

const faqScript = faqJsonLd(faqs);
const crumbScript = breadcrumbJsonLd([
  { name: "Heritage at Stonebridge homes", item: `${SITE_ORIGIN}/` },
  { name: "Heritage at Stonebridge amenities", item: pageUrl("/amenities") },
]);
const pageScript = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Heritage at Stonebridge Amenities | Clubhouse, Pools, Pickleball",
  url: pageUrl("/amenities"),
  dateModified: CONTENT_LASTMOD,
  about: { "@id": `${SITE_ORIGIN}/#community` },
});

export const head: DocumentHead = {
  title: "Heritage at Stonebridge Amenities | Clubhouse, Pools, Pickleball",
  meta: [
    {
      name: "description",
      content: `Clubhouse, pools, fitness, pickleball, and bocce at Heritage at Stonebridge, Summerlin West 89138. Call ${business.telephoneDisplay}.`,
    },
    { property: "og:title", content: "Heritage at Stonebridge Amenities" },
    { property: "og:image", content: `${SITE_ORIGIN}${media.poolCabanas.fallback}` },
    { property: "og:url", content: `${SITE_ORIGIN}/amenities/` },
    { name: "robots", content: "index, follow" },
  ],
  links: [{ rel: "canonical", href: `${SITE_ORIGIN}/amenities/` }],
};

export default component$(() => {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={faqScript} />
      <script type="application/ld+json" dangerouslySetInnerHTML={crumbScript} />
      <script type="application/ld+json" dangerouslySetInnerHTML={pageScript} />
      <BreadcrumbNav current="Heritage at Stonebridge amenities" />
      <CampaignHero
        eyebrow="Amenities · Summerlin West 89138"
        title="Heritage at Stonebridge amenities"
        lede={`Pools, fitness, pickleball, and bocce sit at the clubhouse at ${community.clubhouseDisplay}. Call ${business.telephoneDisplay} to tour.`}
        imageSrc={media.poolCabanas.src}
        imageAlt={media.poolCabanas.alt}
      >
        <a href={business.telephoneHref} class="lux-btn">
          Call {business.telephoneDisplay}
        </a>
      </CampaignHero>

      <section class="bg-hsb-cream py-16">
        <div class="lux-wrap">
          <h2 class="font-display text-4xl text-hsb-dark">Clubhouse amenities in Heritage at Stonebridge</h2>
          <p class="mt-4 max-w-3xl text-hsb-text">
            The HOA clubhouse at {community.clubhouseDisplay} holds the pools, fitness rooms,
            pickleball, and bocce. Clubhouse hours posted on the community site: {community.clubhouseHours}.
            That building is not the brokerage office at {business.addressDisplay}. Facts below follow
            the community site as of {COMMUNITY_VERIFIED}.{" "}
            <a class="underline" href={COMMUNITY_SOURCE}>
              heritageatstonebridge.org
            </a>
            . Clubhouse hours posted there: {community.clubhouseHours}.
          </p>
          <div class="mt-10">
            <AmenityGrid />
          </div>
        </div>
      </section>

      <section class="bg-white py-16">
        <div class="lux-wrap grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {gallery.map((photo) => (
            <SitePhoto
              key={photo.src}
              src={photo.src}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              class="h-52 w-full object-cover"
            />
          ))}
        </div>
      </section>

      <section class="bg-hsb-sand py-16">
        <div class="lux-wrap max-w-4xl space-y-6">
          <h2 class="font-display text-4xl text-hsb-dark">Amenity questions</h2>
          {faqs.map((item) => (
            <article key={item.question} class="border border-hsb-border bg-white p-6">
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
