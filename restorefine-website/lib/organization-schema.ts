/**
 * The business in schema.org terms: on every page through the root layout.
 * Its @id is the homepage address with no "#" fragment; other schemas point to it by that id.
 */
export const ORGANIZATION_ID = "https://www.restorefine.co.uk/";

/** Shown to visitors on the contact page; keep both the same */
export const OPENING_HOURS_TEXT = "Monday to Saturday, 11am to 8pm. Closed on Sunday.";

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": ORGANIZATION_ID,
  name: "RestoRefine",
  legalName: "RestoRefine Ltd",
  alternateName: "RestoRefine Studios",
  url: ORGANIZATION_ID,
  logo: "https://www.restorefine.co.uk/restorefine-logoblack.svg",
  telephone: "+44 141 483 5850",
  email: "hello@restorefine.com",
  foundingDate: "2024-06",
  founder: [
    { "@type": "Person", name: "Rohit Acharya" },
    { "@type": "Person", name: "Harpreet Singh" },
  ],
  address: {
    "@type": "PostalAddress",
    streetAddress: "(Unit 54) 24 Fairley Street",
    addressLocality: "Glasgow",
    addressRegion: "Scotland",
    postalCode: "G51 2SN",
    addressCountry: "GB",
  },
  geo: { "@type": "GeoCoordinates", latitude: 55.8531988, longitude: -4.3020711 },
  hasMap: "https://www.google.com/maps?cid=9752497725737048823",
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "11:00",
    closes: "20:00",
  },
  areaServed: [
    { "@type": "Country", name: "Scotland" },
    { "@type": "Country", name: "United Kingdom" },
  ],
  identifier: { "@type": "PropertyValue", propertyID: "Companies House", value: "SC812619" },
  sameAs: ["https://www.instagram.com/restorefine/", "https://uk.linkedin.com/company/restorefine"],
};

/** Author of every article: the name shown under the title and the Article schema's author */
export const ARTICLE_AUTHOR = "Rohit Acharya";

export const articleAuthorSchema = {
  "@type": "Person",
  name: ARTICLE_AUTHOR,
  jobTitle: "Founder",
  worksFor: { "@id": ORGANIZATION_ID },
};
