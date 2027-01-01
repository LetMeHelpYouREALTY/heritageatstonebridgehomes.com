import { component$ } from "@builder.io/qwik";

interface RealScoutHeroWidgetProps {
  agentEncodedId: string;
  sortOrder?: string;
  listingStatus?: string;
  propertyTypes?: string;
  priceMin?: string;
  priceMax?: string;
  title?: string;
  subtitle?: string;
}

export const RealScoutHeroWidget = component$<RealScoutHeroWidgetProps>(
  ({
    agentEncodedId,
    sortOrder = "STATUS_AND_SIGNIFICANT_CHANGE",
    listingStatus = "For Sale",
    propertyTypes = "SFR,MF",
    priceMin = "500000",
    priceMax = "800000",
    title = "Featured homes",
    subtitle = "Live MLS listings",
  }) => {
    return (
      <section class="bg-hsb-cream py-16">
        <div class="lux-wrap">
          <h2 class="font-display text-4xl text-hsb-dark">{title}</h2>
          <p class="mt-3 text-lg text-hsb-text">{subtitle}</p>
          <div class="mt-8 border border-hsb-border bg-white p-4">
            <realscout-office-listings
              agent-encoded-id={agentEncodedId}
              sort-order={sortOrder}
              listing-status={listingStatus}
              property-types={propertyTypes}
              price-min={priceMin}
              price-max={priceMax}
              class="block min-h-[400px] w-full"
            />
          </div>
          <p class="mt-4 text-sm text-hsb-muted">
            Listing data comes from the MLS through RealScout and can change without notice.
          </p>
        </div>
      </section>
    );
  },
);
