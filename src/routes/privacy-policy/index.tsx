import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { NapBlock } from "~/components/nap/NapBlock";
import { business } from "~/config/business";
import { SITE_ORIGIN } from "~/config/schema";

export const head: DocumentHead = {
  title: `Privacy Policy | Heritage Stonebridge`,
  meta: [
    {
      name: "description",
      content: `Privacy policy for ${business.name}. Contact ${business.telephoneDisplay}. ${business.addressDisplay}.`,
    },
    { name: "robots", content: "index, follow" },
  ],
  links: [{ rel: "canonical", href: `${SITE_ORIGIN}/privacy-policy/` }],
};

export default component$(() => {
  return (
    <article class="lux-wrap max-w-3xl py-16">
      <h1 class="font-display text-4xl text-hsb-dark">Privacy Policy</h1>
      <p class="mt-6 text-lg text-hsb-text">
        {business.name} respects your privacy. This page describes how we handle contact
        information submitted through heritageatstonebridgehomes.com.
      </p>
      <div class="mt-8">
        <NapBlock />
      </div>
      <div class="mt-8 space-y-4 text-hsb-text">
        <p>
          Information you send through this website — including name, phone, email, and property
          questions — is used to respond to your real estate inquiry. We do not sell your contact
          information.
        </p>
        <p>
          Questions about this policy: call{" "}
          <a href={business.telephoneHref} class="font-semibold text-hsb-primary underline-offset-4 hover:underline">
            {business.telephoneDisplay}
          </a>{" "}
          or visit {business.addressDisplay}.
        </p>
      </div>
    </article>
  );
});
