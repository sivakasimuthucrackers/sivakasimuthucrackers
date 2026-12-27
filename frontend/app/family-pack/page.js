import LandingPage from "@/components/seo/LandingPage";
import { pageMetadata } from "@/constants/seo";

export const metadata = pageMetadata({
  title: "Family Pack Crackers in Sivakasi | Sivakasi Muthu Crackers",
  description:
    "Family pack crackers at Sivakasi Muthu Crackers, Konampatti, Sivakasi. Up to 80% offer on selected products, Delivery across permitted areas in India, minimum order ₹3,000. WhatsApp 7010400258.",
  path: "/family-pack",
});

export default function FamilyPackPage() {
  return (
    <LandingPage
      eyebrow="Family Celebration"
      title="Family Pack Crackers"
      intro="Kudumbaththodu Deepavali, New Year matrum ella pandigaigalukkum etra family pack vagaigal Sivakasi Muthu Crackers-il kidaikkum. Unga budget-kku etra pack-a therndhedhukka, price list paarthu WhatsApp-il order seiyungal."
      points={[
        {
          title: "Family Packs",
          text: "Browse the latest family pack and festival combo options in our product catalogue.",
        },
        {
          title: "Up to 80% Offer",
          text: "Up to 80% offer is available on selected products. Please confirm the current offer price before ordering.",
        },
        {
          title: "Delivery Across India",
          text: "Delivery is available across permitted areas in India with a minimum order of ₹3,000.",
        },
      ]}
      sections={[
        {
          title: "Choose a Family Pack for Your Celebration",
          text: "Check the latest price list for available family pack options, MRP and offer prices. Then WhatsApp your selected pack, city and PIN code to 7010400258 so our team can confirm availability and delivery details.",
        },
      ]}
      faqs={[
        {
          question: "How do I choose a family pack?",
          answer:
            "Check the Sivakasi crackers price list 2027, compare the available family pack options, and WhatsApp your selection to 7010400258 for confirmation.",
        },
        {
          question: "What is the minimum order for delivery?",
          answer:
            "The minimum order is ₹3,000. Delivery is available across permitted areas in India, and delivery charge and timing will be confirmed for your destination.",
        },
      ]}
      relatedLinks={[
        { href: "/gift-box", label: "Sivakasi Gift Box Crackers" },
        { href: "/kids-pack", label: "Kids Pack Crackers" },
        { href: "/price-list", label: "Sivakasi Crackers Price List 2027" },
        { href: "/products", label: "Sivakasi Crackers Online" },
      ]}
    />
  );
}
