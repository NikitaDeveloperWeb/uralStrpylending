export default function StructuredData() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          name: "УралСтройДерево",
          description: "Строим тёплые бани, каркасные дома, хозблоки и веранды в Златоусте по скандинавским технологиям.",
          url: "https://uralstroyderevo.ru",
          telephone: "+79514347744",
          email: "uralstroyderevo@gmail.com",
          address: {
            "@type": "PostalAddress",
            streetAddress: "пр. Мира, 20-г",
            addressLocality: "Златоуст",
            addressRegion: "Челябинская область",
            addressCountry: "RU",
          },
          geo: {
            "@type": "GeoCoordinates",
            latitude: 55.111330,
            longitude: 59.710729,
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
              opens: "10:00",
              closes: "17:00",
            },
          ],
          priceRange: "₽₽",
          image: "/images/og-image.jpg",
          sameAs: [
            "https://vk.ru/ysd74",
            "https://www.instagram.com/uralstroywood",
          ],
        }),
      }}
    />
  );
}
