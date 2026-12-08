import type { Metadata } from "next";
import DeliveryCatalog, { type Product } from "./DeliveryCatalog";
import P59WebChat from "./P59WebChat";
import menu from "./delivery-menu.json";
import { getDeliveryCatalog } from "../lib/deliveryCatalog";
import NearMeFaq from "../components/NearMeFaq";
import nearMeFaq from "../lib/nearMeFaq.json";

export const metadata: Metadata = {
  title: { absolute: "Weed Delivery Brampton | PLANETS 59" },
  description: "Browse the PLANETS 59 flower delivery menu in Brampton and connect with the store dispatcher through LIVE ORDER, daily from 10:00 a.m. to 10:00 p.m.",
  alternates: {
    canonical: "https://www.planets59.com/weed-delivery-brampton",
  },
};

export default async function DeliveryPage() {
  const products = await getDeliveryCatalog(menu.products as Product[]);
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "PLANETS 59 Weed Delivery Menu in Brampton",
      url: "https://www.planets59.com/weed-delivery-brampton",
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: menu.products.length,
        itemListElement: menu.products.map((product, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: product.name,
        })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "PLANETS 59 Weed Delivery",
      serviceType: "Weed delivery",
      url: "https://www.planets59.com/weed-delivery-brampton",
      areaServed: { "@type": "City", name: "Brampton" },
      hoursAvailable: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: "10:00",
        closes: "22:00",
      },
      offers: {
        "@type": "Offer",
        name: "PLANETS 59 delivery fee",
        price: "10.00",
        priceCurrency: "CAD",
        eligibleTransactionVolume: {
          "@type": "PriceSpecification",
          name: "Product minimum",
          minPrice: "60.00",
          priceCurrency: "CAD",
        },
      },
    },
  ];
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <DeliveryCatalog products={products} />
      <P59WebChat />
      <NearMeFaq id="delivery-near-me" q={nearMeFaq.delivery!.q} a={nearMeFaq.delivery!.a} />
    </>
  );
}
