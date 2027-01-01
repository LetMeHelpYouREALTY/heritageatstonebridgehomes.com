import { component$ } from "@builder.io/qwik";
import { useLocation } from "@builder.io/qwik-city";
import { BreadcrumbNav } from "~/components/community/BreadcrumbNav";
import { CampaignHero } from "~/components/community/CampaignHero";
import { ContactStrip } from "~/components/community/ContactStrip";
import { RealScoutHeroWidget } from "~/components/real-estate/RealScoutHeroWidget";
import { business } from "~/config/business";
import { REALSCOUT_AGENT_ID, breadcrumbJsonLd, faqJsonLd } from "~/config/community";
import { pageUrl, SITE_ORIGIN } from "~/config/schema";

export type GuideFaq = {
  question: string;
  answer: string;
};

export type GuideSection = {
  heading: string;
  answer: string;
};

export type GuideLink = {
  href: string;
  label: string;
};

type InnerGuidePageProps = {
  eyebrow: string;
  title: string;
  lede: string;
  faqs: readonly GuideFaq[];
  sections: readonly GuideSection[];
  links?: readonly GuideLink[];
  showListings?: boolean;
};

export const InnerGuidePage = component$<InnerGuidePageProps>(
  ({ eyebrow, title, lede, faqs, sections, links = [], showListings = true }) => {
    const loc = useLocation();
    const faqScript = faqJsonLd(faqs);
    const crumbScript = breadcrumbJsonLd([
      { name: "Heritage at Stonebridge homes", item: `${SITE_ORIGIN}/` },
      { name: title, item: pageUrl(loc.url.pathname) },
    ]);

    return (
      <>
        <script type="application/ld+json" dangerouslySetInnerHTML={faqScript} />
        <script type="application/ld+json" dangerouslySetInnerHTML={crumbScript} />
        <BreadcrumbNav current={title} />
        <CampaignHero eyebrow={eyebrow} title={title} lede={lede}>
          <a href={business.telephoneHref}>Call {business.telephoneDisplay}</a>
          <a href="/contact/">Contact the office</a>
        </CampaignHero>

        <section class="bg-white py-16">
          <div class="lux-wrap max-w-4xl space-y-10">
            {sections.map((section) => (
              <article key={section.heading}>
                <h2 class="font-display text-3xl text-hsb-dark">{section.heading}</h2>
                <p class="mt-3 text-lg text-hsb-text">{section.answer}</p>
              </article>
            ))}
          </div>
        </section>

        {links.length > 0 && (
          <section class="bg-hsb-cream py-12">
            <div class="lux-wrap">
              <h2 class="font-display text-3xl text-hsb-dark">Related Heritage at Stonebridge pages</h2>
              <ul class="mt-6 grid gap-3 sm:grid-cols-2">
                {links.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} class="font-semibold text-hsb-primary underline-offset-4 hover:underline">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        <section class="bg-white py-16">
          <div class="lux-wrap max-w-4xl">
            <h2 class="font-display text-3xl text-hsb-dark">Questions</h2>
            <div class="mt-8 space-y-6">
              {faqs.map((item) => (
                <article key={item.question} class="border border-hsb-border p-6">
                  <h3 class="font-display text-2xl text-hsb-dark">{item.question}</h3>
                  <p class="mt-2 text-hsb-text">{item.answer}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {showListings && (
          <RealScoutHeroWidget
            agentEncodedId={REALSCOUT_AGENT_ID}
            title="Heritage at Stonebridge listings"
            subtitle="Live MLS homes on Heritage streets. Prices change."
          />
        )}

        <ContactStrip />
      </>
    );
  },
);
