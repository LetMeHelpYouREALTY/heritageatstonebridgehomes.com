import { component$ } from "@builder.io/qwik";
import { HeritageListings } from "./HeritageListings";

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
    title = "Heritage at Stonebridge listings",
    subtitle = "Live MLS homes on Heritage streets. Prices change.",
  }) => {
    return (
      <section class="bg-hsb-cream py-16">
        <div class="lux-wrap">
          <h2 class="font-display text-4xl text-hsb-dark">{title}</h2>
          <p class="mt-3 text-lg text-hsb-text">{subtitle}</p>
          <div class="mt-8">
            <HeritageListings />
          </div>
          <p class="mt-4 text-sm text-hsb-muted">
            Listing data comes from the MLS through RealScout and can change without notice.
          </p>
        </div>
      </section>
    );
  },
);
