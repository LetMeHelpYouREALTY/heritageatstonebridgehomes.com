import { component$ } from "@builder.io/qwik";
import { business } from "~/config/business";

/** Compact GBP-matching NAP, rendered in the site header on every page. */
export const NapBar = component$(() => {
  return (
    <div class="bg-hsb-dark text-xs text-white sm:text-sm">
      <div class="lux-wrap flex flex-col gap-1 py-2 sm:flex-row sm:items-center sm:justify-between">
        <p class="font-semibold">{business.name}</p>
        <p>
          <a
            href={business.mapsUrl}
            class="underline-offset-2 hover:underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            {business.addressDisplay}
          </a>
          <span class="mx-2" aria-hidden="true">
            ·
          </span>
          <a href={business.telephoneHref} class="whitespace-nowrap font-semibold">
            {business.telephoneDisplay}
          </a>
        </p>
      </div>
    </div>
  );
});
