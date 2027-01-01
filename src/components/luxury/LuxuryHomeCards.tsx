import { component$ } from "@builder.io/qwik";
import { media } from "~/config/media";
import { business } from "~/config/business";

const collections = [
  { name: "Cromwell", sqft: "1,232–1,422 sq ft" },
  { name: "Stirling", sqft: "1,747–2,236 sq ft" },
  { name: "Evander", sqft: "2,515–2,873 sq ft" },
] as const;

export const LuxuryHomeCards = component$(() => {
  return (
    <div class="grid gap-8 md:grid-cols-3">
      {collections.map((home) => (
        <article key={home.name} class="border border-hsb-border bg-white">
          <img
            src={media.homeExterior.src}
            alt={media.homeExterior.alt}
            width={media.homeExterior.width}
            height={media.homeExterior.height}
            class="h-56 w-full object-cover"
            loading="lazy"
          />
          <div class="p-6">
            <h3 class="font-display text-2xl text-hsb-dark">{home.name} collection</h3>
            <p class="mt-2 text-hsb-text">{home.sqft}. List price comes from the current MLS sheet.</p>
            <a href={business.telephoneHref} class="lux-btn mt-4">
              Call {business.telephoneDisplay}
            </a>
          </div>
        </article>
      ))}
    </div>
  );
});
