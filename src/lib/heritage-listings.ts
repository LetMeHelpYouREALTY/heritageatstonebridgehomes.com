import {
  HERITAGE_SEARCH_BOUNDS,
  REALSCOUT_GRAPHQL_URL,
  isHeritageListingAddress,
  realScoutListingUrl,
} from "~/config/community";

export type HeritageListing = {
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

let cachedListings: Promise<HeritageListing[]> | null = null;

export function listingAddress(listing: HeritageListing): string {
  return `${listing.address}, ${listing.city}, NV ${listing.postal_code}`;
}

export function formatListingPrice(price: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(price);
}

export function heritageListingsJsonLd(listings: readonly HeritageListing[]): string {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Heritage at Stonebridge homes for sale",
    numberOfItems: listings.length,
    itemListElement: listings.map((listing, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: realScoutListingUrl(listing.slug),
      item: {
        "@type": "RealEstateListing",
        name: listingAddress(listing),
        url: realScoutListingUrl(listing.slug),
        image: listing.thumbnail_image_url ?? undefined,
        offers: {
          "@type": "Offer",
          price: listing.display_price,
          priceCurrency: "USD",
          availability: "https://schema.org/InStock",
        },
      },
    })),
  });
}

async function requestHeritageListings(): Promise<HeritageListing[]> {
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
  return found
    .filter((listing) => isHeritageListingAddress(listing.address))
    .sort((a, b) => a.display_price - b.display_price);
}

/** Live Heritage street listings. Successful SSG fetches are reused across pages. */
export async function fetchHeritageListings(options?: {
  fresh?: boolean;
}): Promise<HeritageListing[]> {
  if (options?.fresh) {
    return requestHeritageListings();
  }
  if (!cachedListings) {
    cachedListings = requestHeritageListings().catch((error: unknown) => {
      cachedListings = null;
      throw error;
    });
  }
  return cachedListings;
}
