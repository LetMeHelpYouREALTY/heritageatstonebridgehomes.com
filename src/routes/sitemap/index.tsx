import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { NapBlock } from "~/components/nap/NapBlock";
import { business } from "~/config/business";
import { SITE_ORIGIN } from "~/config/schema";

export const head: DocumentHead = {
  title: `Sitemap | ${business.name}`,
  meta: [
    {
      name: "description",
      content: `Sitemap for ${business.name}. Heritage at Stonebridge pages, listings, and guides. Call ${business.telephoneDisplay}.`,
    },
    { name: "robots", content: "index, follow" },
  ],
  links: [{ rel: "canonical", href: `${SITE_ORIGIN}/sitemap/` }],
};

const groups = [
  {
    heading: "Core pages",
    links: [
      ["/", "Homepage"],
      ["/about/", "About Dr. Jan Duffy"],
      ["/contact/", "Contact"],
      ["/amenities/", "Amenities"],
      ["/real-estate/", "Listing search"],
      ["/buy-heritage-at-stonebridge/", "Buy"],
      ["/sell-heritage-at-stonebridge/", "Sell"],
    ],
  },
  {
    heading: "Homes and 55+ guides",
    links: [
      ["/homes-for-sale-stonebridge-summerlin/", "Homes for sale in Stonebridge"],
      ["/heritage-at-stonebridge-homes-for-sale/", "Heritage homes for sale"],
      ["/luxury-homes/", "Luxury homes"],
      ["/55-plus-communities/", "55+ communities"],
      ["/summerlin-55-plus-communities/", "Summerlin 55+ communities"],
      ["/best-55-plus-communities-las-vegas/", "Compare 55+ communities"],
    ],
  },
  {
    heading: "Service areas",
    links: [
      ["/las-vegas-real-estate/", "Las Vegas real estate"],
      ["/summerlin-homes/", "Summerlin homes"],
      ["/northwest-las-vegas/", "Northwest Las Vegas"],
      ["/red-rock-canyon-communities/", "Red Rock Canyon communities"],
      ["/henderson-real-estate/", "Henderson real estate"],
      ["/boulder-city-homes/", "Boulder City homes"],
    ],
  },
  {
    heading: "Resources",
    links: [
      ["/blog/", "Guides"],
      ["/market-analysis/", "Market analysis"],
      ["/community-guides/", "Community guides"],
      ["/testimonials/", "Google reviews"],
      ["/privacy-policy/", "Privacy policy"],
      ["/terms-of-service/", "Terms of service"],
    ],
  },
] as const;

export default component$(() => {
  return (
    <div class="lux-wrap py-16">
      <h1 class="font-display text-4xl text-hsb-dark">Sitemap</h1>
      <div class="mt-8">
        <NapBlock />
      </div>

      <div class="mt-8 border border-hsb-border bg-hsb-cream p-6">
        <h2 class="font-display text-2xl text-hsb-dark">XML sitemaps</h2>
        <ul class="mt-4 space-y-2">
          <li>
            <a href="/sitemap.xml" class="font-semibold text-hsb-primary underline-offset-4 hover:underline">
              Main sitemap index
            </a>
          </li>
          <li>
            <a href="/sitemap-pages.xml" class="font-semibold text-hsb-primary underline-offset-4 hover:underline">
              Pages sitemap
            </a>
          </li>
          <li>
            <a href="/sitemap-properties.xml" class="font-semibold text-hsb-primary underline-offset-4 hover:underline">
              Properties sitemap
            </a>
          </li>
          <li>
            <a href="/sitemap-images.xml" class="font-semibold text-hsb-primary underline-offset-4 hover:underline">
              Images sitemap
            </a>
          </li>
        </ul>
      </div>

      <div class="mt-12 grid gap-8 md:grid-cols-2">
        {groups.map((group) => (
          <div key={group.heading}>
            <h2 class="font-display text-2xl text-hsb-dark">{group.heading}</h2>
            <ul class="mt-4 space-y-2">
              {group.links.map(([href, label]) => (
                <li key={href}>
                  <a href={href} class="font-semibold text-hsb-primary underline-offset-4 hover:underline">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
});
