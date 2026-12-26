import LandingPage from "@/components/seo/LandingPage";
import { pageMetadata } from "@/constants/seo";

export const metadata = pageMetadata({
  title: "Wholesale Crackers in Sivakasi | Sivakasi Muthu Crackers",
  description:
    "Wholesale crackers supplier in Konampatti, Sivakasi. All India delivery available. For wholesale price and bulk order details, call 9600333302 or WhatsApp 7010400258.",
  path: "/wholesale",
});

export default function WholesalePage() {
  return (
    <LandingPage
      eyebrow="Bulk & Wholesale"
      title="Wholesale Crackers – Sivakasi"
      intro="Kadai, reseller matrum bulk order-kku wholesale vilaiyil pattasu vagaigal Sivakasi Muthu Crackers-il kidaikkum. Unga thevaiya WhatsApp-il anuppungal; current availability and price details confirm seivom."
      points={[
        {
          title: "Retail & Resellers",
          text: "Share your product list and quantity on WhatsApp for a wholesale enquiry.",
        },
        {
          title: "Latest Price List",
          text: "Download the Sivakasi pattasu price list before sending your bulk order enquiry.",
        },
        {
          title: "All India Delivery",
          text: "All India delivery is available. Delivery details will be confirmed for your destination and order.",
        },
      ]}
    />
  );
}
