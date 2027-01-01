import { component$ } from "@builder.io/qwik";

type BreadcrumbNavProps = {
  current: string;
};

export const BreadcrumbNav = component$<BreadcrumbNavProps>(({ current }) => {
  return (
    <nav aria-label="Breadcrumb" class="border-b border-hsb-border bg-hsb-cream">
      <ol class="lux-wrap flex flex-wrap items-center gap-2 py-3 text-sm text-hsb-muted">
        <li>
          <a href="/" class="font-semibold text-hsb-primary underline-offset-4 hover:underline">
            Heritage at Stonebridge homes
          </a>
        </li>
        <li aria-hidden="true">/</li>
        <li aria-current="page" class="text-hsb-dark">
          {current}
        </li>
      </ol>
    </nav>
  );
});
