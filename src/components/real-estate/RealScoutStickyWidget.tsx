import { component$, useSignal, useVisibleTask$ } from "@builder.io/qwik";
import { business } from "~/config/business";

interface RealScoutStickyWidgetProps {
  agentEncodedId: string;
  sortOrder?: string;
  listingStatus?: string;
  propertyTypes?: string;
  priceMin?: string;
  priceMax?: string;
  title?: string;
  subtitle?: string;
}

export const RealScoutStickyWidget = component$<RealScoutStickyWidgetProps>(
  ({
    agentEncodedId,
    sortOrder = "STATUS_AND_SIGNIFICANT_CHANGE",
    listingStatus = "For Sale",
    propertyTypes = "SFR,MF",
    priceMin,
    priceMax,
    title = "Heritage listings",
    subtitle = "Call (702) 789-6561",
  }) => {
    const isVisible = useSignal(false);
    const isExpanded = useSignal(false);

    useVisibleTask$(() => {
      const timer = setTimeout(() => {
        isVisible.value = true;
      }, 5000);

      return () => clearTimeout(timer);
    });

    return (
      <div
        class={`fixed right-4 top-1/2 z-50 -translate-y-1/2 transition-all duration-500 ${
          isVisible.value ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"
        }`}
      >
        <div class="relative w-80 max-h-[600px] overflow-hidden border border-hsb-border bg-white shadow-xl">
          <div class="bg-hsb-dark p-4 text-white">
            <div class="flex items-center justify-between">
              <div>
                <h3 class="font-display text-lg">{title}</h3>
                <p class="text-sm text-hsb-sand">{subtitle}</p>
              </div>
              <button
                type="button"
                onClick$={() => (isExpanded.value = !isExpanded.value)}
                class="text-white"
                aria-label={isExpanded.value ? "Collapse listings" : "Expand listings"}
              >
                <svg
                  class={`h-5 w-5 transition-transform ${isExpanded.value ? "rotate-180" : ""}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
            </div>
          </div>

          <div
            class={`transition-all duration-300 ${
              isExpanded.value ? "max-h-[500px]" : "max-h-0 overflow-hidden"
            }`}
          >
            <div class="p-4">
              <p class="mb-4 text-center text-sm text-hsb-muted">
                Live MLS listings. Prices change. Call {business.telephoneDisplay}.
              </p>
              <div class="mb-4 min-h-[300px]">
                <realscout-office-listings
                  agent-encoded-id={agentEncodedId}
                  sort-order={sortOrder}
                  listing-status={listingStatus}
                  property-types={propertyTypes}
                  price-min={priceMin}
                  price-max={priceMax}
                  class="w-full"
                />
              </div>
              <a href={business.telephoneHref} class="lux-btn w-full">
                Call {business.telephoneDisplay}
              </a>
            </div>
          </div>

          <button
            type="button"
            onClick$={() => (isVisible.value = false)}
            class="absolute -top-2 -left-2 flex h-8 w-8 items-center justify-center bg-hsb-primary text-white"
            aria-label="Close sticky panel"
          >
            <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>
      </div>
    );
  },
);
