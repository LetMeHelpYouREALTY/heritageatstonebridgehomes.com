import { component$, useSignal, useVisibleTask$ } from "@builder.io/qwik";
import { gallery } from "~/config/media";

export const HeroImageCarousel = component$(() => {
  const currentIndex = useSignal(0);

  useVisibleTask$(() => {
    const interval = setInterval(() => {
      currentIndex.value = (currentIndex.value + 1) % gallery.length;
    }, 5000);
    return () => clearInterval(interval);
  });

  const photo = gallery[currentIndex.value];

  return (
    <div class="relative h-96 overflow-hidden md:h-[520px]">
      <img src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} class="h-full w-full object-cover" />
      <div class="absolute inset-0 bg-gradient-to-t from-hsb-dark/70 to-transparent" />
      <p class="absolute bottom-6 left-6 max-w-xl font-display text-2xl text-white">{photo.alt}</p>
    </div>
  );
});
