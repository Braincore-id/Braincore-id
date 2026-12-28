export const organization = (description: string) => ({
  "@context": "https://schema.org",
  "@type": [
    "Organization",
    "ProfessionalService"
  ],
  "@id": "https://braincore.id/#organization",
  "name": "Braincore.id",
  "legalName": "PT. Algonacci Sobat Nusantara",
  "url": "https://braincore.id/",
  "logo": "https://braincore.id/static/images/favicon.png",
  "image": "https://braincore.id/static/images/banner.webp",
  "description": description,
  "telephone": "+6281299851170",
  "email": "braincore.id@gmail.com",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Jl. Letjen S. Parman No.28, Grogol Petamburan",
    "addressLocality": "Kota Jakarta Barat",
    "addressRegion": "DKI Jakarta",
    "postalCode": "11470",
    "addressCountry": "ID"
  },
  "areaServed": "ID",
  "parentOrganization": {
    "@id": "https://algonetwork.id/#organization"
  },
  "sameAs": [
    "https://www.instagram.com/braincore.id/",
    "https://www.tiktok.com/@braincore.id",
    "https://www.linkedin.com/company/braincore-id",
    "https://twitter.com/braincore_id"
  ]
});
