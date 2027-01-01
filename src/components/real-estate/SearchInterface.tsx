import { component$ } from "@builder.io/qwik";
import { RealScoutSimpleSearch } from "./RealScoutSimpleSearch";
import { REALSCOUT_AGENT_ID } from "~/config/community";
import { business } from "~/config/business";

export interface SearchInterfaceProps {
  initialFilters?: Record<string, unknown>;
  onSearch?: (filters: Record<string, unknown>) => void;
}

export const SearchInterface = component$<SearchInterfaceProps>(() => {
  return (
    <div class="lux-wrap py-12">
      <h2 class="font-display text-4xl text-hsb-dark">Search Heritage at Stonebridge homes</h2>
      <p class="mt-3 max-w-2xl text-hsb-text">
        Live listings come from the MLS through RealScout. Call {business.telephoneDisplay} for a
        private tour.
      </p>
      <div class="mt-8">
        <RealScoutSimpleSearch agentEncodedId={REALSCOUT_AGENT_ID} />
      </div>
    </div>
  );
});
