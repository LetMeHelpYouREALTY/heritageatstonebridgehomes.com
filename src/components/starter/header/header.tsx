import { component$, useSignal } from "@builder.io/qwik";
import { NapBar } from "~/components/nap/NapBar";
import { business } from "~/config/business";
import { media } from "~/config/media";

const links = [
  { href: "/", label: "Home" },
  { href: "/amenities/", label: "Amenities" },
  { href: "/buy-heritage-at-stonebridge/", label: "Buy" },
  { href: "/sell-heritage-at-stonebridge/", label: "Sell" },
  { href: "/about/", label: "About" },
  { href: "/contact/", label: "Contact" },
] as const;

export default component$(() => {
  const menuOpen = useSignal(false);

  return (
    <header class="sticky top-0 z-50 bg-hsb-cream/95 backdrop-blur-md">
      <NapBar />
      <div class="lux-wrap flex items-center justify-between gap-4 py-4">
        <a href="/" class="flex items-center gap-3" title={business.name}>
          <img
            src={media.agent.src}
            alt={media.agent.alt}
            width={44}
            height={44}
            class="h-11 w-11 rounded-full object-cover"
          />
          <span class="font-display text-lg leading-tight text-hsb-dark">
            Heritage Stonebridge
            <span class="block text-sm font-body tracking-wide text-hsb-muted">Homes By Dr. Jan Duffy</span>
          </span>
        </a>

        <nav class="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              class="text-sm font-semibold tracking-wide text-hsb-dark hover:text-hsb-primary"
            >
              {link.label}
            </a>
          ))}
          <a href={business.telephoneHref} class="lux-btn">
            {business.telephoneDisplay}
          </a>
        </nav>

        <button
          type="button"
          class="lux-btn-outline lg:hidden"
          aria-expanded={menuOpen.value}
          aria-controls="mobile-nav"
          onClick$={() => {
            menuOpen.value = !menuOpen.value;
          }}
        >
          Menu
        </button>
      </div>

      {menuOpen.value && (
        <nav id="mobile-nav" class="border-t border-hsb-border bg-hsb-cream px-4 py-4 lg:hidden" aria-label="Mobile">
          <ul class="space-y-3">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} class="block py-1 font-semibold text-hsb-dark">
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a href={business.telephoneHref} class="lux-btn w-full">
                Call {business.telephoneDisplay}
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
});
