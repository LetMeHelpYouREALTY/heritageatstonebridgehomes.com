import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { AmenityGrid } from "~/components/community/AmenityGrid";
import { ContactStrip } from "~/components/community/ContactStrip";
import { SitePhoto } from "~/components/media/SitePhoto";
import { RealScoutHeroWidget } from "~/components/real-estate/RealScoutHeroWidget";
import { business } from "~/config/business";
import {
  DEFAULT_OG_IMAGE,
  community,
  faqJsonLd,
} from "~/config/community";
import { gallery, media } from "~/config/media";
import { CONTENT_LASTMOD, SITE_ORIGIN } from "~/config/schema";

const homeFaqs = [
  {
    question: "Where is Heritage at Stonebridge?",
    answer:
      "Heritage at Stonebridge is a guard-gated 55+ Lennar community in Summerlin West, Las Vegas, ZIP 89138. Dr. Jan Duffy helps buyers and sellers with tours and MLS listings tied to this neighborhood.",
  },
  {
    question: "How many homes are in the community?",
    answer: `The community site lists ${community.homes} single-story Lennar homes with a staffed gate and an on-site clubhouse.`,
  },
  {
    question: "What is life like inside the gates?",
    answer:
      "Residents use a staffed gatehouse, not a shared code. The clubhouse area includes pools, fitness, pickleball, bocce, and walking paths within the neighborhood.",
  },
  {
    question: "How do I start with Dr. Jan Duffy?",
    answer: `Call or text ${business.telephoneDisplay}. Dr. Jan Duffy, licensed since 2008, works with buyers and sellers inside Heritage at Stonebridge. Office hours: ${business.hoursDisplay}.`,
  },
] as const;

const homeFaqScript = faqJsonLd(homeFaqs);
const homePageScript = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Heritage at Stonebridge Realtor | 55+ Summerlin West Homes",
  url: `${SITE_ORIGIN}/`,
  dateModified: CONTENT_LASTMOD,
  isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
  about: { "@id": `${SITE_ORIGIN}/#community` },
});

export default component$(() => {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={homeFaqScript} />
      <script type="application/ld+json" dangerouslySetInnerHTML={homePageScript} />

      <section class="relative min-h-[78vh] overflow-hidden bg-hsb-dark text-white">
        <SitePhoto
          src={media.clubhouseExterior.src}
          alt={media.clubhouseExterior.alt}
          width={media.clubhouseExterior.width}
          height={media.clubhouseExterior.height}
          priority
          class="absolute inset-0 h-full w-full object-cover"
        />
        <div class="absolute inset-0 bg-gradient-to-r from-hsb-dark/85 via-hsb-dark/50 to-transparent" />
        <div class="lux-wrap relative py-24 sm:py-32">
          <p class="text-xs font-semibold uppercase tracking-[0.22em] text-hsb-accent-light">
            Summerlin West · 89138
          </p>
          <h1 class="mt-4 max-w-3xl font-display text-5xl leading-tight text-white sm:text-7xl">
            Heritage at Stonebridge homes
          </h1>
          <p class="mt-6 max-w-2xl text-lg text-hsb-sand">
            Heritage at Stonebridge is a guard-gated 55+ Lennar community with {community.homes}{" "}
            single-story homes in Summerlin West. Call {business.telephoneDisplay} to tour with Dr.
            Jan Duffy.
          </p>
          <div class="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={business.telephoneHref} class="lux-btn">
              Call {business.telephoneDisplay}
            </a>
            <a href="/buy-heritage-at-stonebridge/" class="lux-btn-ghost">
              Buy in Heritage
            </a>
            <a href="/sell-heritage-at-stonebridge/" class="lux-btn-ghost">
              Sell in Heritage
            </a>
          </div>
        </div>
      </section>

      <section class="border-b border-hsb-border bg-hsb-cream py-10">
        <div class="lux-wrap grid gap-6 sm:grid-cols-3">
          <div>
            <p class="font-display text-4xl text-hsb-primary">{community.homes}</p>
            <p class="mt-1 text-sm uppercase tracking-wide text-hsb-muted">Single-story homes</p>
          </div>
          <div>
            <p class="font-display text-4xl text-hsb-primary">{community.amenityCountLabel}</p>
            <p class="mt-1 text-sm uppercase tracking-wide text-hsb-muted">Clubhouse amenities</p>
          </div>
          <div>
            <p class="font-display text-4xl text-hsb-primary">55+</p>
            <p class="mt-1 text-sm uppercase tracking-wide text-hsb-muted">Age-qualified community</p>
          </div>
        </div>
      </section>

      <section class="bg-white py-16">
        <div class="lux-wrap">
          <p class="lux-kicker">Clubhouse and courts</p>
          <h2 class="mt-3 font-display text-4xl text-hsb-dark">
            Heritage at Stonebridge amenities in Summerlin West
          </h2>
          <p class="mt-4 max-w-3xl text-lg text-hsb-text">
            The clubhouse at {community.clubhouseDisplay} holds the pools, fitness rooms, pickleball,
            and bocce. Visitors check in at the staffed gate.
          </p>
          <div class="mt-10">
            <AmenityGrid />
          </div>
          <p class="mt-8">
            <a href="/amenities/" class="font-semibold text-hsb-primary underline-offset-4 hover:underline">
              See Heritage at Stonebridge amenities
            </a>
          </p>
        </div>
      </section>

      <section class="bg-hsb-sand py-16">
        <div class="lux-wrap">
          <p class="lux-kicker">On the grounds</p>
          <h2 class="mt-3 font-display text-4xl text-hsb-dark">Photos from Heritage at Stonebridge</h2>
          <div class="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {gallery.map((photo) => (
              <SitePhoto
                key={photo.src}
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                class="h-48 w-full object-cover"
              />
            ))}
          </div>
        </div>
      </section>

      <section class="bg-hsb-cream py-16">
        <div class="lux-wrap grid items-center gap-10 lg:grid-cols-2">
          <SitePhoto
            src={media.agent.src}
            alt={media.agent.alt}
            width={media.agent.width}
            height={media.agent.height}
            class="mx-auto h-80 w-80 object-cover"
          />
          <div>
            <p class="lux-kicker">{business.name}</p>
            <h2 class="mt-3 font-display text-4xl text-hsb-dark">Work with Dr. Jan Duffy</h2>
            <p class="mt-4 text-lg text-hsb-text">
              Dr. Jan Duffy, REALTOR® with {business.broker}, license {business.license}, helps
              buyers and sellers inside Heritage at Stonebridge. Office: {business.addressDisplay}.{" "}
              {business.hoursDisplay}.
            </p>
            <div class="mt-6 flex flex-col gap-3 sm:flex-row">
              <a href={business.telephoneHref} class="lux-btn">
                Call {business.telephoneDisplay}
              </a>
              <a href="/about/" class="lux-btn-outline">
                About Dr. Jan Duffy
              </a>
            </div>
          </div>
        </div>
      </section>

      <section class="bg-white py-16">
        <div class="lux-wrap grid gap-8 lg:grid-cols-3">
          <article class="border border-hsb-border p-6">
            <h2 class="font-display text-2xl text-hsb-dark">Cromwell collection</h2>
            <p class="mt-3 text-hsb-text">Published plans list Cromwell homes at 1,232–1,422 sq ft.</p>
          </article>
          <article class="border border-hsb-border p-6">
            <h2 class="font-display text-2xl text-hsb-dark">Stirling collection</h2>
            <p class="mt-3 text-hsb-text">Published plans list Stirling homes at 1,747–2,236 sq ft.</p>
          </article>
          <article class="border border-hsb-border p-6">
            <h2 class="font-display text-2xl text-hsb-dark">Evander collection</h2>
            <p class="mt-3 text-hsb-text">Published plans list Evander homes at 2,515–2,873 sq ft.</p>
          </article>
        </div>
        <p class="lux-wrap mt-6 text-sm text-hsb-muted">
          List prices change with the MLS. Call {business.telephoneDisplay} for homes on the market
          now. The home photo on this site is a Lennar elevation rendering, not a listing photo.
        </p>
      </section>

      <section class="relative overflow-hidden bg-hsb-dark py-20 text-white">
        <SitePhoto
          src={media.redRock.src}
          alt={media.redRock.alt}
          width={media.redRock.width}
          height={media.redRock.height}
          class="absolute inset-0 h-full w-full object-cover opacity-40"
        />
        <div class="lux-wrap relative">
          <p class="text-xs font-semibold uppercase tracking-[0.22em] text-hsb-accent-light">
            Nearby
          </p>
          <h2 class="mt-3 font-display text-4xl text-white">Red Rock Canyon from Summerlin West</h2>
          <p class="mt-4 max-w-2xl text-lg text-hsb-sand">
            Heritage at Stonebridge sits in 89138, west of the Strip, with Red Rock Canyon as the
            mountain backdrop. Photo: Frank Schulenburg, CC BY-SA 4.0, Wikimedia Commons.
          </p>
        </div>
      </section>

      <section class="bg-hsb-cream py-16">
        <div class="lux-wrap max-w-4xl">
          <h2 class="font-display text-4xl text-hsb-dark">Heritage at Stonebridge questions</h2>
          <p class="mt-4 text-hsb-text">
            Direct answers about buying, selling, and the clubhouse in this Summerlin West 55+
            community.
          </p>
          <div class="mt-10 space-y-6">
            {homeFaqs.map((item) => (
              <article key={item.question} class="border border-hsb-border bg-white p-6">
                <h3 class="font-display text-2xl text-hsb-dark">{item.question}</h3>
                <p class="mt-2 text-hsb-text">{item.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ContactStrip />

      <RealScoutHeroWidget
        agentEncodedId="QWdlbnQtMjI1MDUw"
        title="Heritage at Stonebridge listings"
        subtitle="Live MLS homes on Heritage streets. Prices change."
      />
    </>
  );
});

export const head: DocumentHead = {
  title: "Heritage at Stonebridge Realtor | 55+ Summerlin West Homes",
  meta: [
    {
      name: "description",
      content:
        "421 guard-gated Lennar homes in Summerlin West (89138). Clubhouse pools, fitness, and pickleball. Dr. Jan Duffy, REALTOR® since 2008. Call (702) 789-6561.",
    },
    {
      name: "robots",
      content: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1",
    },
    {
      property: "og:title",
      content: "Heritage at Stonebridge Realtor | 55+ Summerlin West Homes",
    },
    {
      property: "og:description",
      content:
        "421 guard-gated Lennar homes in Summerlin West (89138). Clubhouse pools, fitness, and pickleball. Dr. Jan Duffy. Call (702) 789-6561.",
    },
    { property: "og:image", content: DEFAULT_OG_IMAGE },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:type", content: "website" },
    { property: "og:url", content: `${SITE_ORIGIN}/` },
    { property: "og:site_name", content: business.name },
    { property: "og:locale", content: "en_US" },
    { name: "geo.region", content: "US-NV" },
    { name: "geo.placename", content: "Las Vegas, Nevada" },
    { name: "geo.position", content: `${business.geo.latitude};${business.geo.longitude}` },
    { name: "ICBM", content: `${business.geo.latitude}, ${business.geo.longitude}` },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:image", content: DEFAULT_OG_IMAGE },
    { name: "twitter:title", content: "Heritage at Stonebridge Realtor | 55+ Summerlin West Homes" },
    {
      name: "twitter:description",
      content:
        "421 guard-gated Lennar homes in Summerlin West (89138). Clubhouse pools, fitness, and pickleball. Dr. Jan Duffy. Call (702) 789-6561.",
    },
    { name: "author", content: "Dr. Jan Duffy" },
  ],
  links: [{ rel: "canonical", href: `${SITE_ORIGIN}/` }],
};
