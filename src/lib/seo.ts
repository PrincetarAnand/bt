// Centralized SEO constants for BTech Aqua.
// Update SITE_URL if the primary domain changes.
export const SITE_URL = "https://btechaqua.in";
export const SITE_NAME = "BTech Aqua";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.jpg`;
export const SITE_DESCRIPTION =
  "Chennai manufacturer of bottle filling, soda filling and jar rinsing machines and industrial RO plants. Request a custom quote from BTech Aqua.";

type PageSeo = { title: string; description: string; path: string };

// Shared per-page head: title, description, canonical, Open Graph and Twitter tags.
export function pageHead({ title, description, path }: PageSeo) {
  const url = `${SITE_URL}${path}`;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:image", content: DEFAULT_OG_IMAGE },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: DEFAULT_OG_IMAGE },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}

export const ORGANIZATION_JSONLD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/favicon.svg`,
  description:
    "BTech Aqua manufactures bottling and filling machinery and industrial reverse osmosis (RO) water purification plants in Chennai, Tamil Nadu.",
  foundingDate: "2016",
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: "+91-97311-81694",
      email: "info@btechaqua.in",
      contactType: "sales",
    },
  ],
};

export const LOCAL_BUSINESS_JSONLD = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${SITE_URL}/#business`,
  name: SITE_NAME,
  image: DEFAULT_OG_IMAGE,
  url: SITE_URL,
  telephone: "+91-97311-81694",
  email: "info@btechaqua.in",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Srinivasa nagar, Plot 226, pammadukulam, Ambattur",
    addressLocality: "Chennai",
    addressRegion: "Tamil Nadu",
    postalCode: "600052",
    addressCountry: "IN",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      opens: "09:00",
      closes: "18:00",
    },
  ],
};
