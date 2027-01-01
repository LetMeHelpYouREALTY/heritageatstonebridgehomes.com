import { component$, Slot } from "@builder.io/qwik";
import { SitePhoto } from "~/components/media/SitePhoto";
import { media } from "~/config/media";

type CampaignHeroProps = {
  eyebrow: string;
  title: string;
  lede: string;
  imageSrc?: string;
  imageAlt?: string;
};

export const CampaignHero = component$<CampaignHeroProps>(
  ({
    eyebrow,
    title,
    lede,
    imageSrc = media.clubhouseExterior.src,
    imageAlt = media.clubhouseExterior.alt,
  }) => {
    return (
      <section class="relative min-h-[62vh] overflow-hidden bg-hsb-dark text-white">
        <SitePhoto
          src={imageSrc}
          alt={imageAlt}
          width={1920}
          height={1080}
          priority
          class="absolute inset-0 h-full w-full object-cover"
        />
        <div class="absolute inset-0 bg-gradient-to-r from-hsb-dark/85 via-hsb-dark/55 to-hsb-dark/20" />
        <div class="lux-wrap relative py-20 sm:py-28">
          <p class="text-xs font-semibold uppercase tracking-[0.22em] text-hsb-accent-light">{eyebrow}</p>
          <h1 class="mt-4 max-w-3xl font-display text-4xl leading-tight text-white sm:text-6xl">{title}</h1>
          <p class="mt-6 max-w-2xl text-lg text-hsb-sand">{lede}</p>
          <div class="mt-8 flex flex-col gap-3 sm:flex-row [&_a]:lux-btn">
            <Slot />
          </div>
        </div>
      </section>
    );
  },
);
