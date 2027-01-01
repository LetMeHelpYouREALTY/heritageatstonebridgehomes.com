import { component$, useSignal, useTask$, useVisibleTask$ } from "@builder.io/qwik";
import { business } from "~/config/business";
import { realScoutListingUrl } from "~/config/community";
import {
  fetchHeritageListings,
  formatListingPrice,
  heritageListingsJsonLd,
  listingAddress,
  type HeritageListing,
} from "~/lib/heritage-listings";

const MLS_DISCLAIMER =
  "© 2027 Greater Las Vegas Association of Realtors (GLVAR). Information deemed reliable but not guaranteed. Listing data comes from the MLS through RealScout and can change without notice.";

export const HeritageListings = component$(() => {
  const listings = useSignal<HeritageListing[]>([]);
  const status = useSignal<"loading" | "ready" | "error">("loading");

  useTask$(async () => {
    try {
      listings.value = await fetchHeritageListings();
      status.value = "ready";
    } catch {
      status.value = "error";
    }
  });

  useVisibleTask$(async () => {
    try {
      listings.value = await fetchHeritageListings({ fresh: true });
      status.value = "ready";
    } catch {
      if (status.value === "loading") {
        status.value = "error";
      }
    }
  });

  if (status.value === "loading") {
    return (
      <p class="text-hsb-muted" role="status">
        Loading Heritage at Stonebridge listings…
      </p>
    );
  }

  if (status.value === "error") {
    return (
      <p class="text-hsb-text">
        Live Heritage listings did not load. Call {business.telephoneDisplay} for the
        current MLS sheet.
      </p>
    );
  }

  if (listings.value.length === 0) {
    return (
      <div class="border border-hsb-border bg-white p-6">
        <p class="text-lg text-hsb-text">
          No Heritage at Stonebridge homes are marked For Sale on the MLS right now.
          Call {business.telephoneDisplay} for the current list.
        </p>
        <a href={business.telephoneHref} class="lux-btn mt-6 inline-flex">
          Call {business.telephoneDisplay}
        </a>
      </div>
    );
  }

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={heritageListingsJsonLd(listings.value)}
      />
      <ul class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {listings.value.map((listing) => (
          <li key={listing.id} class="border border-hsb-border bg-white">
            <a
              href={realScoutListingUrl(listing.slug)}
              target="_blank"
              rel="noopener noreferrer"
              class="block"
            >
              {listing.thumbnail_image_url ? (
                <img
                  src={listing.thumbnail_image_url}
                  alt={`${listingAddress(listing)} in Heritage at Stonebridge`}
                  width={640}
                  height={420}
                  loading="lazy"
                  class="h-48 w-full object-cover"
                />
              ) : null}
              <div class="p-4">
                <p class="text-sm font-semibold uppercase tracking-wide text-hsb-muted">
                  {listing.display_status}
                </p>
                <p class="mt-1 font-display text-2xl text-hsb-dark">
                  {formatListingPrice(listing.display_price)}
                </p>
                <p class="mt-1 text-sm text-hsb-text">{listing.compact_quick_stats}</p>
                <p class="mt-2 text-sm text-hsb-text">{listingAddress(listing)}</p>
              </div>
            </a>
          </li>
        ))}
      </ul>
      <p class="mt-4 text-sm text-hsb-muted">{MLS_DISCLAIMER}</p>
    </div>
  );
});
