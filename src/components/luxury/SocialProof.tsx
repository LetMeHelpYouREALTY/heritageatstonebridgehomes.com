import { component$ } from "@builder.io/qwik";
import { business } from "~/config/business";

export const SocialProof = component$(() => {
  return (
    <div class="border border-hsb-border bg-white p-8">
      <h3 class="font-display text-3xl text-hsb-dark">Google reviews</h3>
      <p class="mt-3 text-hsb-text">
        Read current Google reviews for {business.name}. This site does not invent star ratings.
      </p>
      <a
        href={business.reviewsUrl}
        target="_blank"
        rel="noopener noreferrer"
        class="lux-btn mt-6"
      >
        View Google Reviews
      </a>
    </div>
  );
});
