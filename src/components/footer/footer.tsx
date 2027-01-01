import { component$ } from "@builder.io/qwik";
import { business } from "~/config/business";
import { media } from "~/config/media";

export const Footer = component$(() => {
  return (
    <footer class="bg-hsb-dark text-white">
      <div class="lux-wrap grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <img
            src={media.agent.src}
            alt={media.agent.alt}
            width={72}
            height={72}
            class="mb-4 h-16 w-16 rounded-full object-cover"
          />
          <p class="font-display text-2xl">{business.name}</p>
          <p class="mt-3 text-sm text-hsb-sand">
            {business.addressDisplay}
            <br />
            <a href={business.telephoneHref} class="font-semibold text-white">
              {business.telephoneDisplay}
            </a>
            <br />
            {business.hoursDisplay}
          </p>
          <p class="mt-4 flex flex-wrap gap-3 text-sm">
            <a href={business.mapsUrl} class="underline-offset-2 hover:underline" target="_blank" rel="noopener noreferrer">
              Directions
            </a>
            <a href={business.reviewsUrl} class="underline-offset-2 hover:underline" target="_blank" rel="noopener noreferrer">
              View Google Reviews
            </a>
          </p>
        </div>
        <div>
          <h2 class="font-display text-xl">Heritage at Stonebridge</h2>
          <ul class="mt-4 space-y-2 text-sm text-hsb-sand">
            <li><a href="/amenities/" class="hover:text-white">Amenities in Summerlin West</a></li>
            <li><a href="/buy-heritage-at-stonebridge/" class="hover:text-white">Buy in Heritage at Stonebridge</a></li>
            <li><a href="/sell-heritage-at-stonebridge/" class="hover:text-white">Sell in Heritage at Stonebridge</a></li>
            <li><a href="/heritage-at-stonebridge-homes-for-sale/" class="hover:text-white">Homes for sale in Heritage</a></li>
            <li><a href="/new-listing-heritage-at-stonebridge/" class="hover:text-white">New listing</a></li>
          </ul>
        </div>
        <div>
          <h2 class="font-display text-xl">Las Vegas 55+ communities</h2>
          <ul class="mt-4 space-y-2 text-sm text-hsb-sand">
            <li><a href="/summerlin-homes/" class="hover:text-white">Summerlin homes</a></li>
            <li><a href="/55-plus-communities/" class="hover:text-white">55+ communities</a></li>
            <li><a href="/red-rock-canyon-communities/" class="hover:text-white">Red Rock Canyon communities</a></li>
            <li><a href="/about/" class="hover:text-white">About Dr. Jan Duffy</a></li>
            <li><a href="/contact/" class="hover:text-white">Contact</a></li>
          </ul>
        </div>
        <div>
          <h2 class="font-display text-xl">Office map</h2>
          <iframe
            title="Map of Heritage Stonebridge at 930 Silverfir Court, Suite B, Las Vegas, NV 89138"
            src={business.mapsEmbedUrl}
            class="mt-4 h-40 w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
      <div class="border-t border-white/10">
        <div class="lux-wrap space-y-3 py-6 text-xs text-hsb-sand">
          <p>
            © 2027 {business.name} · {business.broker} · License {business.license}
          </p>
          <p>
            Equal Housing Opportunity. Listing data comes from the MLS through RealScout and can
            change without notice. Information is deemed reliable but not guaranteed.
          </p>
          <p class="flex flex-wrap gap-4">
            <a href="/privacy-policy/" class="hover:text-white">Privacy Policy</a>
            <a href="/terms-of-service/" class="hover:text-white">Terms of Service</a>
            <a href="/sitemap/" class="hover:text-white">Sitemap</a>
            <a href="/llms.txt" class="hover:text-white">llms.txt</a>
          </p>
        </div>
      </div>
    </footer>
  );
});
