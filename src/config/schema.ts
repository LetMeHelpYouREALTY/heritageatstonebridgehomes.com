import { business, localBusinessJsonLd, openingHoursSpecification, postalAddress } from "./business";
import { media } from "./media";

export const SITE_ORIGIN = "https://www.heritageatstonebridgehomes.com";

/** Last significant content update for sitemap lastmod. */
export const CONTENT_LASTMOD = "2027-01-01";

/** Canonical page URL. Inner pages use a trailing slash to match Qwik SSG directories. */
export function pageUrl(path: string): string {
  if (!path || path === "/") return `${SITE_ORIGIN}/`;
  const withLead = path.startsWith("/") ? path : `/${path}`;
  const clean = withLead.split("?")[0].split("#")[0];
  return clean.endsWith("/") ? `${SITE_ORIGIN}${clean}` : `${SITE_ORIGIN}${clean}/`;
}

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_ORIGIN}/#website`,
  name: business.name,
  url: `${SITE_ORIGIN}/`,
  publisher: { "@id": `${SITE_ORIGIN}/#localbusiness` },
  inLanguage: "en-US",
} as const;

export const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${SITE_ORIGIN}/#person`,
  name: "Dr. Jan Duffy",
  jobTitle: "Real Estate Agent",
  image: `${SITE_ORIGIN}${media.agent.fallback}`,
  telephone: business.telephone,
  email: business.email,
  url: `${SITE_ORIGIN}/about/`,
  worksFor: { "@id": `${SITE_ORIGIN}/#localbusiness` },
  hasCredential: {
    "@type": "EducationalOccupationalCredential",
    credentialCategory: "Professional License",
    identifier: business.license,
  },
} as const;

export const communityJsonLd = {
  "@context": "https://schema.org",
  "@type": "Residence",
  "@id": `${SITE_ORIGIN}/#community`,
  name: "Heritage at Stonebridge",
  description:
    "Guard-gated, age-qualified 55+ Lennar community with 421 single-story homes in Summerlin West, Las Vegas, NV 89138.",
  url: `${SITE_ORIGIN}/`,
  image: `${SITE_ORIGIN}${media.clubhouseExterior.fallback}`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Las Vegas",
    addressRegion: "NV",
    postalCode: "89138",
    addressCountry: "US",
  },
} as const;

export const siteGraphJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      ...localBusinessJsonLd,
      "@context": undefined,
      "@id": `${SITE_ORIGIN}/#localbusiness`,
      url: `${SITE_ORIGIN}/`,
      image: `${SITE_ORIGIN}${media.agent.fallback}`,
      logo: `${SITE_ORIGIN}${media.clubhouseExterior.fallback}`,
    },
    websiteJsonLd,
    personJsonLd,
    communityJsonLd,
  ],
} as const;

export const SITE_GRAPH_JSON_LD = JSON.stringify(siteGraphJsonLd);

export { openingHoursSpecification, postalAddress };
