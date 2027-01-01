import { component$, Slot, useStyles$ } from "@builder.io/qwik";
import { routeLoader$ } from "@builder.io/qwik-city";
import { InnerPageBanner } from "~/components/community/InnerPageBanner";
import { Footer } from "~/components/footer";
import { LocalBusinessSchema } from "~/components/seo/LocalBusinessSchema";
import Header from "~/components/starter/header/header";

import styles from "./styles.css?inline";

export const useServerTimeLoader = routeLoader$(() => {
  return {
    date: new Date().toISOString(),
  };
});

export default component$(() => {
  useStyles$(styles);
  return (
    <>
      <LocalBusinessSchema />
      <Header />
      <InnerPageBanner />
      <main>
        <Slot />
      </main>
      <Footer />
    </>
  );
});
