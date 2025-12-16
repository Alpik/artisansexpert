import { BUSINESS_INFO, SERVICES, COVERAGE_AREAS } from "@/lib/constants";

export function JsonLd() {
  const localBusiness = {
    "@context": "https://schema.org",
    "@type": "RoofingContractor",
    "@id": "https://xavier-multiservice-habitat.fr/#business",
    name: BUSINESS_INFO.name,
    alternateName: "Xavier Multiservice Habitat Couverture Brest",
    description:
      "Artisan couvreur à Brest avec 30 ans d'expérience. Spécialiste couverture, charpenterie et construction de terrasses.",
    url: "https://xavier-multiservice-habitat.fr",
    telephone: BUSINESS_INFO.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: BUSINESS_INFO.address.street,
      addressLocality: "Brest",
      postalCode: "29200",
      addressRegion: "Finistère",
      addressCountry: "FR",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 48.3904,
      longitude: -4.4861,
    },
    areaServed: COVERAGE_AREAS.map((area) => ({
      "@type": "City",
      name: area,
    })),
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: BUSINESS_INFO.googleRating,
      reviewCount: BUSINESS_INFO.googleReviews,
      bestRating: 5,
      worstRating: 1,
    },
    priceRange: "€€",
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:00",
        closes: "17:00",
      },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Services de couverture et construction",
      itemListElement: SERVICES.map((service, index) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.title,
          description: service.description,
        },
        position: index + 1,
      })),
    },
    sameAs: [BUSINESS_INFO.socialLinks.facebook, BUSINESS_INFO.socialLinks.instagram].filter(
      (link) => link !== "#"
    ),
  };

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Accueil",
        item: "https://xavier-multiservice-habitat.fr",
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
    </>
  );
}
