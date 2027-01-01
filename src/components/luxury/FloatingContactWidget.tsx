import { component$ } from "@builder.io/qwik";
import { business } from "~/config/business";

export const FloatingContactWidget = component$(() => {
  return (
    <a
      href={business.telephoneHref}
      class="lux-btn fixed right-4 bottom-4 z-50 shadow-lg"
    >
      Call {business.telephoneDisplay}
    </a>
  );
});
