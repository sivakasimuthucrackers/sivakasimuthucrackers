export const SITE_URL = "https://www.sivakasimuthucrackers.com";

export const BUSINESS = {
  name: "Sivakasi Muthu Crackers",
  tagline: "Fun begins with us",
  phoneDisplay: "+91 96003 33302",
  phoneHref: "tel:+919600333302",
  whatsappDisplay: "+91 70104 00258",
  whatsappUrl: "https://wa.me/917010400258",
  email: "sivakasimuthucrackers@gmail.com",
  address:
    "3/270, H6, Near Sankari Marriage Hall, Opp. AJ Polytechnic College, Sattur Road, Konampatti, Sivakasi – 626189, Virudhunagar District, Tamil Nadu",
  hours: "Monday–Sunday, 9:00 am–9:00 pm",
  mapsUrl: "https://maps.app.goo.gl/X37Pw6upmqWb7od68",
  facebookUrl: "https://www.facebook.com/share/1DMNA6HUZf/",
  instagramUrl: "https://www.instagram.com/muthucrackers/",
  youtubeUrl: "https://www.youtube.com/@muthucrackers",
};

export function pageMetadata({ title, description, path }) {
  const url = path === "/" ? SITE_URL : `${SITE_URL}${path}`;

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: BUSINESS.name,
      title,
      description,
      url,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "Store",
  "@id": `${SITE_URL}/#business`,
  name: BUSINESS.name,
  slogan: BUSINESS.tagline,
  url: SITE_URL,
  telephone: "+91-9600333302",
  email: BUSINESS.email,
  address: {
    "@type": "PostalAddress",
    streetAddress:
      "3/270, H6, Near Sankari Marriage Hall, Opp. AJ Polytechnic College, Sattur Road, Konampatti",
    addressLocality: "Sivakasi",
    addressRegion: "Tamil Nadu",
    postalCode: "626189",
    addressCountry: "IN",
  },
  areaServed: {
    "@type": "Country",
    name: "India",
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
        "Sunday",
      ],
      opens: "09:00",
      closes: "21:00",
    },
  ],
  hasMap: BUSINESS.mapsUrl,
  sameAs: [
    BUSINESS.facebookUrl,
    BUSINESS.instagramUrl,
    BUSINESS.youtubeUrl,
  ],
};
