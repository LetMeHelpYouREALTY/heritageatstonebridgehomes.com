import { component$ } from "@builder.io/qwik";
import { business } from "~/config/business";

export const PriceCalculator = component$(() => {
  return (
    <div class="border border-hsb-border bg-white p-8">
      <h3 class="font-display text-3xl text-hsb-dark">Heritage at Stonebridge pricing</h3>
      <p class="mt-3 text-hsb-text">
        List prices change with the MLS. Dr. Jan Duffy prices from sold homes inside this community.
        Call {business.telephoneDisplay} for the homes on the market now.
      </p>
      <a href={business.telephoneHref} class="lux-btn mt-6">
        Call {business.telephoneDisplay}
      </a>
    </div>
  );
});
