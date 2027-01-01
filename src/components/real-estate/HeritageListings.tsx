import { component$, useSignal, useVisibleTask$ } from "@builder.io/qwik";
import { business } from "~/config/business";
import {
  HERITAGE_SEARCH_BOUNDS,
  REALSCOUT_GRAPHQL_URL,
  isHeritageListingAddress,
  realScoutListingUrl,
} from "~/config/community";

type HeritageListing = {
  id: string;
  address: string;
  city: string;
  postal_code: string;
  display_price: number;
  display_status: string;
  compact_quick_stats: string;
  thumbnail_image_url: string | null;
  slug: string;
};

type ListingSearchResponse = {
  data?: {
    current_user?: {
      basic_search?: {
        listings?: HeritageListing[];
      };
    };
  };
};

const LISTING_SEARCH_QUERY = `
  query ListingSearch($data: MapSearchInput!) {
    current_user {
      basic_search(map_arguments: $data) {
        listings {
          id
          address
          city
          postal_code
          display_price
          display_status
          compact_quick_stats
          thumbnail_image_url
          slug
        }
      }
    }
  }
`;

const MLS_DISCLAIMER =
  "© 2027 Greater Las Vegas Association of Realtors (GLVAR). Information deemed reliable but not guaranteed. Listing data comes from the MLS through RealScout and can change without notice.";

function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(price);
}

function listingAddress(listing: HeritageListing): string {
  return `${listing.address}, ${listing.city}, NV ${listing.postal_code}`;
}

export const HeritageListings = component$(() => {
  const listings = useSignal<HeritageListing[]>([]);
  const status = useSignal<"loading" | "ready" | "error">("loading");

  useVisibleTask$(async () => {
    try {
      const response = await fetch(REALSCOUT_GRAPHQL_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          operationName: "ListingSearch",
          variables: {
            data: {
              sort: "NEWEST",
              ...HERITAGE_SEARCH_BOUNDS,
              for_sale: true,
              for_rent: false,
              coming_soon: true,
              property_types: ["SFR"],
            },
          },
          query: LISTING_SEARCH_QUERY,
        }),
      });
      if (!response.ok) {
        throw new Error(`RealScout search ${response.status}`);
      }
      const payload = (await response.json()) as ListingSearchResponse;
      const found = payload.data?.current_user?.basic_search?.listings ?? [];
      listings.value = found
        .filter((listing) => isHeritageListingAddress(listing.address))
        .sort((a, b) => a.display_price - b.display_price);
      status.value = "ready";
    } catch {
      status.value = "error";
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
                  {formatPrice(listing.display_price)}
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
