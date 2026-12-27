import LandingPage from "@/components/seo/LandingPage";
import { pageMetadata } from "@/constants/seo";

export const metadata = pageMetadata({
  title: "Sivakasi Crackers Wholesale | Sivakasi Muthu Crackers",
  description:
    "Sivakasi crackers wholesale enquiries for shops, resellers and bulk orders at Sivakasi Muthu Crackers, Konampatti. Delivery across permitted areas in India. Call 9600333302 or WhatsApp 7010400258.",
  path: "/wholesale",
});

export default function WholesalePage() {
  return (
    <LandingPage
      eyebrow="Bulk & Wholesale"
      title="Sivakasi Crackers Wholesale"
      intro="Kadai, reseller matrum bulk order-kku Sivakasi crackers wholesale enquiry Sivakasi Muthu Crackers-il seiyalam. Product list, quantity, city and PIN code WhatsApp-il anuppungal; current availability, wholesale price and delivery details confirm seivom."
      points={[
        {
          title: "Shops & Resellers",
          text: "Share your product list and expected quantity on WhatsApp for a wholesale enquiry.",
        },
        {
          title: "Latest Price List",
          text: "Download the Sivakasi crackers price list before sending your bulk order enquiry.",
        },
        {
          title: "Delivery Across India",
          text: "Delivery is available across permitted areas in India. Delivery charge and timing will be confirmed for your destination and order.",
        },
      ]}
      sections={[
        {
          title: "How to Send a Wholesale Enquiry",
          text: "First check the latest price list and product catalogue. Then WhatsApp your shop name, city, PIN code, selected products and quantities to 7010400258. Our team will confirm current stock, wholesale pricing and delivery details before order confirmation.",
        },
        {
          title: "Wholesale Orders from Konampatti, Sivakasi",
          text: "Visit Sivakasi Muthu Crackers at 3/270, H6, Near Sankari Marriage Hall, Opp. AJ Polytechnic College, Sattur Road, Konampatti, Sivakasi – 626189. The shop is open 9 am–9 pm every day, including Sunday.",
        },
      ]}
      faqs={[
        {
          question: "How can I ask for Sivakasi crackers wholesale prices?",
          answer:
            "WhatsApp your product list, quantity, city and PIN code to 7010400258. Our team will confirm current availability and wholesale price details.",
        },
        {
          question: "Is Delivery across permitted areas in India for bulk orders?",
          answer:
            "Yes, Delivery is available across permitted areas in India. Delivery charge and timing depend on the destination and order, so our team will confirm them for your enquiry.",
        },
        {
          question: "Where is the wholesale crackers shop located?",
          answer:
            "Sivakasi Muthu Crackers is at 3/270, H6, Near Sankari Marriage Hall, Opp. AJ Polytechnic College, Sattur Road, Konampatti, Sivakasi – 626189.",
        },
      ]}
      relatedLinks={[
        { href: "/products", label: "Sivakasi Crackers Online" },
        { href: "/price-list", label: "Sivakasi Crackers Price List 2027" },
        { href: "/gift-box", label: "Sivakasi Gift Box Crackers" },
        { href: "/family-pack", label: "Family Pack Crackers" },
        { href: "/contact", label: "Crackers Shop in Sivakasi" },
      ]}
    />
  );
}
