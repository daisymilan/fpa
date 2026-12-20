import {
  FACEBOOK_URL,
  GOOGLE_MAPS_LISTING_URL,
  GOOGLE_MAPS_URL,
  INSTAGRAM_URL,
  OFFICE_GEO,
  OFFICE_STREET,
  YOUTUBE_URL,
} from "@/lib/business";

export default function StructuredData() {
  const baseUrl = "https://www.fp-architect.com";

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["LocalBusiness", "ProfessionalService", "Organization"],
        "@id": `${baseUrl}/#business`,
        name: "FPA Design Consultancy",
        legalName: "FPA Design Consultancy",
        alternateName: "FPA Design",
        description:
          "Licensed architectural firm in Baguio City, Benguet, led by Arch. Friendzel B. Pengi, UAP. Architectural design for houses and commercial buildings, interior design, renovation, building permit documentation and construction supervision across Northern Luzon, with remote design for OFWs and clients abroad. Office visits by appointment.",
        url: baseUrl,
        logo: {
          "@type": "ImageObject",
          url: `${baseUrl}/images/logo.png`,
          contentUrl: `${baseUrl}/images/logo.png`,
        },
        image: `${baseUrl}/images/og-image.jpg`,
        telephone: "+639691807841",
        email: "fpadesignconsultancy@gmail.com",
        address: {
          "@type": "PostalAddress",
          streetAddress: OFFICE_STREET,
          addressLocality: "Baguio City",
          addressRegion: "Benguet",
          postalCode: "2600",
          addressCountry: "PH",
        },
        geo: {
          "@type": "GeoCoordinates",
          ...OFFICE_GEO,
        },
        hasMap: GOOGLE_MAPS_URL,
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            // Must match the hours on the Google Business Profile.
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
            opens: "07:00",
            closes: "19:00",
          },
        ],
        sameAs: [
          FACEBOOK_URL,
          INSTAGRAM_URL,
          YOUTUBE_URL,
          GOOGLE_MAPS_LISTING_URL,
        ],
        priceRange: "₱₱",
        currenciesAccepted: "PHP",
        paymentAccepted: "Cash, GCash, Bank Transfer",
        areaServed: [
          {
            "@type": "City",
            name: "Baguio City",
            containedInPlace: { "@type": "State", name: "Benguet", containedInPlace: { "@type": "Country", name: "Philippines" } },
          },
          {
            "@type": "AdministrativeArea",
            name: "Ifugao",
            containedInPlace: { "@type": "Country", name: "Philippines" },
          },
          {
            "@type": "AdministrativeArea",
            name: "Nueva Vizcaya",
            containedInPlace: { "@type": "Country", name: "Philippines" },
          },
          {
            "@type": "State",
            name: "La Union",
            containedInPlace: { "@type": "Country", name: "Philippines" },
          },
          {
            "@type": "State",
            name: "Ilocos Sur",
            containedInPlace: { "@type": "Country", name: "Philippines" },
          },
          { "@type": "Country", name: "Philippines" },
          "Worldwide",
        ],
        serviceArea: {
          "@type": "GeoCircle",
          geoMidpoint: { "@type": "GeoCoordinates", latitude: 16.4023, longitude: 120.596 },
          description: "Baguio City, Cordillera Administrative Region, and Northern Luzon, Philippines, with remote design services worldwide",
        },
        founder: { "@id": `${baseUrl}/#architect` },
        employee: { "@id": `${baseUrl}/#architect` },
        potentialAction: [
          {
            "@type": "ReserveAction",
            name: "Book a Consultation",
            target: {
              "@type": "EntryPoint",
              urlTemplate: `${baseUrl}/contact`,
              actionPlatform: [
                "http://schema.org/DesktopWebPlatform",
                "http://schema.org/MobileWebPlatform",
              ],
            },
            result: {
              "@type": "Reservation",
              name: "Initial Design Consultation",
            },
          },
          {
            "@type": "CommunicateAction",
            name: "Call FPA Design Consultancy",
            target: "tel:+639691807841",
          },
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Architectural & Design Services",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Architectural Design",
                url: `${baseUrl}/services/architectural-design`,
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Interior Design",
                url: `${baseUrl}/services/interior-design`,
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Renovation & Remodeling",
                url: `${baseUrl}/services/renovation-remodeling`,
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Space Planning",
                url: `${baseUrl}/services/space-planning`,
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Construction Project Management",
                url: `${baseUrl}/services/construction-project-management`,
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Construction Supervision",
                url: `${baseUrl}/services/construction-supervision`,
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Building Permit Documentation",
                url: `${baseUrl}/services/building-permit-documentation`,
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "3D Visualization & Rendering",
                url: `${baseUrl}/services/3d-visualization-rendering`,
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Cabinet Design",
                url: `${baseUrl}/services/cabinet-design`,
              },
            },
          ],
        },
      },
      {
        "@type": "Person",
        "@id": `${baseUrl}/#architect`,
        name: "Friendzel B. Pengi",
        url: `${baseUrl}/about`,
        jobTitle: "Licensed Architect",
        honorificPrefix: "Arch.",
        honorificSuffix: "UAP",
        worksFor: { "@id": `${baseUrl}/#business` },
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "Lyceum Northwestern University",
        },
        memberOf: {
          "@type": "Organization",
          name: "United Architects of the Philippines (UAP)",
          address: { "@type": "PostalAddress", addressCountry: "PH" },
        },
        image: `${baseUrl}/images/about/architect.jpg`,
        knowsLanguage: ["English", "Filipino", "Ilocano"],
        hasCredential: [
          {
            "@type": "EducationalOccupationalCredential",
            name: "Licensed Architect",
            credentialCategory: "Professional License",
            recognizedBy: {
              "@type": "Organization",
              name: "Professional Regulation Commission (PRC)",
              address: { "@type": "PostalAddress", addressCountry: "PH" },
            },
          },
          {
            "@type": "EducationalOccupationalCredential",
            name: "Safety Officer 2 (SO2)",
            credentialCategory: "Professional Certification",
            recognizedBy: {
              "@type": "Organization",
              name: "Department of Labor and Employment (DOLE)",
              address: { "@type": "PostalAddress", addressCountry: "PH" },
            },
          },
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${baseUrl}/#website`,
        url: baseUrl,
        name: "FPA Design Consultancy",
        publisher: { "@id": `${baseUrl}/#business` },
        inLanguage: "en-PH",
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
