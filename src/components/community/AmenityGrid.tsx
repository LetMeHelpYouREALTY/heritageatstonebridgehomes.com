import { component$ } from "@builder.io/qwik";
import { communityAmenities } from "~/config/community";

export const AmenityGrid = component$(() => {
  return (
    <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {communityAmenities.map((amenity) => (
        <article key={amenity.title} class="overflow-hidden border border-hsb-border bg-white">
          <img
            src={amenity.image}
            alt={amenity.alt}
            width={1920}
            height={1080}
            loading="lazy"
            class="h-48 w-full object-cover"
          />
          <div class="p-6">
            <h3 class="font-display text-2xl text-hsb-dark">{amenity.title}</h3>
            <p class="mt-3 text-hsb-text">{amenity.detail}</p>
          </div>
        </article>
      ))}
    </div>
  );
});
