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
