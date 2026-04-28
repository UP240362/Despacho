export function JsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LegalService",
        "@id": "https://defensajuridica.mx/#organization",
        name: "Defensa Jurídica — Abogados Asociados",
        url: "https://defensajuridica.mx",
        logo: "https://defensajuridica.mx/logo.svg",
        image: "https://defensajuridica.mx/og-image.jpg",
        description:
          "Despacho jurídico líder en Aguascalientes. Especialistas en derecho laboral, familiar, penal, civil y mercantil. Más de 20 años de experiencia.",
        foundingDate: "2003",
        telephone: "+52-449-272-8415",
        email: "licsergiovidal@gmail.com",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Aguascalientes",
          addressRegion: "Aguascalientes",
          addressCountry: "MX",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: "21.8828",
          longitude: "-102.2916",
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
            opens: "09:00",
            closes: "18:00",
          },
        ],
        areaServed: {
          "@type": "State",
          name: "Aguascalientes",
        },
        knowsAbout: [
          "Derecho Laboral",
          "Derecho Familiar",
          "Derecho Mercantil",
          "Derecho Penal",
          "Derecho Civil",
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Servicios Jurídicos",
          itemListElement: [
            { "@type": "Offer", itemOffered: { "@type": "Service", name: "Conciliación Laboral" } },
            { "@type": "Offer", itemOffered: { "@type": "Service", name: "Divorcios" } },
            { "@type": "Offer", itemOffered: { "@type": "Service", name: "Defensa Penal" } },
            { "@type": "Offer", itemOffered: { "@type": "Service", name: "Litigios Civiles" } },
            { "@type": "Offer", itemOffered: { "@type": "Service", name: "Asesoría Mercantil" } },
          ],
        },
        sameAs: [],
      },
      {
        "@type": "Person",
        "@id": "https://defensajuridica.mx/#founder",
        name: "Sergio Vidal Galicia",
        jobTitle: "Director General",
        worksFor: { "@id": "https://defensajuridica.mx/#organization" },
      },
      {
        "@type": "WebSite",
        "@id": "https://defensajuridica.mx/#website",
        url: "https://defensajuridica.mx",
        name: "Defensa Jurídica",
        publisher: { "@id": "https://defensajuridica.mx/#organization" },
        inLanguage: "es-MX",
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
