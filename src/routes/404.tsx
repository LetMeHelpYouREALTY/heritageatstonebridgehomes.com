import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { NapBlock } from "~/components/nap/NapBlock";
import { business } from "~/config/business";

export const head: DocumentHead = {
  title: `Page Not Found | ${business.name}`,
  meta: [
    {
      name: "description",
      content: `That page was not found. Contact ${business.name} at ${business.telephoneDisplay}. ${business.addressDisplay}.`,
    },
    { name: "robots", content: "noindex, follow" },
  ],
};

export default component$(() => {
  return (
    <section class="lux-wrap py-16">
      <h1 class="font-display text-4xl text-hsb-dark">Page not found</h1>
      <p class="mt-4 text-hsb-text">
        That URL is not on this site. Call {business.telephoneDisplay} or use the details below.
      </p>
      <div class="mt-8 max-w-xl">
        <NapBlock />
      </div>
      <p class="mt-8">
        <a href="/" class="lux-btn">
          Return home
        </a>
      </p>
    </section>
  );
});
