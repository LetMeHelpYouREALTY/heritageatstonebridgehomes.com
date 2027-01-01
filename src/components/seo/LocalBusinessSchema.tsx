import { component$ } from "@builder.io/qwik";
import { SITE_GRAPH_JSON_LD } from "~/config/schema";

export const LocalBusinessSchema = component$(() => {
  return <script type="application/ld+json" dangerouslySetInnerHTML={SITE_GRAPH_JSON_LD} />;
});
