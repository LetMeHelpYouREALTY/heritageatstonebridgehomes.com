import { component$ } from "@builder.io/qwik";
import { useLocation } from "@builder.io/qwik-city";
import { SitePhoto } from "~/components/media/SitePhoto";
import { media } from "~/config/media";

const SKIP = new Set([
  "/",
  "/about",
  "/about/",
  "/contact",
  "/contact/",
  "/amenities",
  "/amenities/",
  "/buy-heritage-at-stonebridge",
  "/buy-heritage-at-stonebridge/",
  "/sell-heritage-at-stonebridge",
  "/sell-heritage-at-stonebridge/",
  "/new-listing-heritage-at-stonebridge",
  "/new-listing-heritage-at-stonebridge/",
  "/luxury-homes",
  "/luxury-homes/",
  "/luxury-living-guide",
  "/luxury-living-guide/",
  "/market-reports",
  "/market-reports/",
  "/mountain-view-homes",
  "/mountain-view-homes/",
  "/neighborhood-insights",
  "/neighborhood-insights/",
  "/testimonials",
  "/testimonials/",
  "/active-adult-communities",
  "/active-adult-communities/",
  "/community-comparison",
  "/community-comparison/",
  "/community-guides",
  "/community-guides/",
  "/first-time-buyers",
  "/first-time-buyers/",
  "/gated-communities",
  "/gated-communities/",
  "/golf-course-homes",
  "/golf-course-homes/",
  "/home-selling-guide",
  "/home-selling-guide/",
  "/market-analysis",
  "/market-analysis/",
  "/blog",
  "/blog/",
  "/real-estate",
  "/real-estate/",
  "/55-plus-communities",
  "/55-plus-communities/",
  "/55-plus-communities-red-rock-canyon",
  "/55-plus-communities-red-rock-canyon/",
  "/homes-for-sale-stonebridge-summerlin",
  "/homes-for-sale-stonebridge-summerlin/",
  "/55-and-over-communities-las-vegas-for-rent",
  "/55-and-over-communities-las-vegas-for-rent/",
  "/affordable-55-plus-communities-las-vegas",
  "/affordable-55-plus-communities-las-vegas/",
  "/55-and-over-communities-summerlin-las-vegas",
  "/55-and-over-communities-summerlin-las-vegas/",
  "/sun-city-del-webb-real-estate",
  "/sun-city-del-webb-real-estate/",
  "/las-vegas-real-estate",
  "/las-vegas-real-estate/",
  "/retirement-communities-las-vegas",
  "/retirement-communities-las-vegas/",
  "/active-adult-lifestyle-communities",
  "/active-adult-lifestyle-communities/",
  "/northwest-las-vegas",
  "/northwest-las-vegas/",
  "/new-55-plus-communities-las-vegas",
  "/new-55-plus-communities-las-vegas/",
  "/heritage-at-stonebridge-homes-for-sale",
  "/heritage-at-stonebridge-homes-for-sale/",
  "/55-plus-communities-las-vegas-for-sale",
  "/55-plus-communities-las-vegas-for-sale/",
  "/henderson-active-adult-communities",
  "/henderson-active-adult-communities/",
  "/55-plus-condos-las-vegas",
  "/55-plus-condos-las-vegas/",
  "/summerlin-homes",
  "/summerlin-homes/",
  "/henderson-real-estate",
  "/henderson-real-estate/",
  "/red-rock-canyon-communities",
  "/red-rock-canyon-communities/",
  "/luxury-retirement-communities-las-vegas",
  "/luxury-retirement-communities-las-vegas/",
  "/summerlin-55-plus-communities",
  "/summerlin-55-plus-communities/",
  "/55-plus-communities-las-vegas",
  "/55-plus-communities-las-vegas/",
  "/best-55-plus-communities-las-vegas",
  "/best-55-plus-communities-las-vegas/",
  "/boulder-city-homes",
  "/boulder-city-homes/",
]);

export const InnerPageBanner = component$(() => {
  const loc = useLocation();
  if (SKIP.has(loc.url.pathname)) {
    return null;
  }

  return (
    <div class="relative h-44 overflow-hidden sm:h-56">
      <SitePhoto
        src={media.clubhouseExterior.src}
        alt={media.clubhouseExterior.alt}
        width={media.clubhouseExterior.width}
        height={media.clubhouseExterior.height}
        class="h-full w-full object-cover"
      />
      <div class="absolute inset-0 bg-hsb-dark/35" />
    </div>
  );
});
