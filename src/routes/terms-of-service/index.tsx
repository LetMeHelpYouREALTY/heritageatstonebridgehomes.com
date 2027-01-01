import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { NapBlock } from "~/components/nap/NapBlock";
import { business } from "~/config/business";
import { SITE_ORIGIN } from "~/config/schema";

export const head: DocumentHead = {
  title: `Terms of Service | Heritage Stonebridge`,
  meta: [
    {
      name: "description",
      content: `Terms of service for ${business.name}. Contact ${business.telephoneDisplay}. ${business.addressDisplay}.`,
    },
    { name: "robots", content: "index, follow" },
  ],
  links: [{ rel: "canonical", href: `${SITE_ORIGIN}/terms-of-service/` }],
};

export default component$(() => {
  return (
    <article class="lux-wrap max-w-3xl py-16">
      <h1 class="font-display text-4xl text-hsb-dark">Terms of Service</h1>
      <p class="mt-6 text-lg text-hsb-text">
        Use of heritageatstonebridgehomes.com is subject to these terms. Real estate services are provided
        by Dr. Jan Duffy with {business.broker}.
      </p>
      <div class="mt-8">
        <NapBlock />
      </div>
      <div class="mt-8 space-y-4 text-hsb-text">
        <p>
          Listings, prices, and availability change. Confirm current information before making a
          decision. Nevada Real Estate License #{business.license}.
        </p>
        <p>
          Contact:{" "}
          <a href={business.telephoneHref} class="font-semibold text-hsb-primary underline-offset-4 hover:underline">
            {business.telephoneDisplay}
          </a>
          , {business.addressDisplay}.
        </p>
      </div>
    </article>
  );
});
