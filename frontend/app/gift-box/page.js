import LandingPage from "@/components/seo/LandingPage";
import { pageMetadata } from "@/constants/seo";

export const metadata = pageMetadata({
  title: "Sivakasi Gift Box Crackers | Sivakasi Muthu Crackers",
  description:
    "Sivakasi gift box crackers for Deepavali, New Year and festival gifting from Sivakasi Muthu Crackers, Konampatti. Up to 80% offer on selected products and Delivery across permitted areas in India.",
  path: "/gift-box",
});

export default function GiftBoxPage() {
  return (
    <LandingPage
      eyebrow="Festival Gifting"
      title="Sivakasi Gift Box Crackers"
      intro="Nanbargal, uravinargal, office staff — ellarukkum gift kodukka etra Sivakasi gift box crackers Sivakasi Muthu Crackers-il kidaikkum. Current gift box options and prices price list-il check panni WhatsApp-il enquiry seiyungal."
      points={[
        {
          title: "Festival Gift Boxes",
          text: "Choose a crackers gift box for family, friends, staff and festival gifting.",
        },
        {
          title: "Bulk Enquiries",
          text: "For bulk or corporate gift box enquiries, call or WhatsApp our shop for current availability.",
        },
        {
          title: "Delivery Across India",
          text: "Delivery is available across permitted areas in India with a minimum order of ₹3,000.",
        },
      ]}
      sections={[
        {
          title: "Gift Box Crackers for Deepavali & New Year",
          text: "Gift boxes make festival gifting simple for families, employees, customers and friends. Check the latest catalogue for available options, then WhatsApp your quantity, city and PIN code so our team can confirm availability and delivery details.",
        },
        {
          title: "Bulk & Corporate Gifting",
          text: "For staff or corporate gifting, share the number of gift boxes required and your delivery destination. Current options and prices will be confirmed by our team before order confirmation.",
        },
      ]}
      faqs={[
        {
          question: "Where can I buy Sivakasi gift box crackers?",
          answer:
            "Sivakasi gift box crackers are available at Sivakasi Muthu Crackers, Konampatti, Sivakasi – 626189. You can also enquire on WhatsApp at 7010400258.",
        },
        {
          question: "Can I order gift boxes in bulk?",
          answer:
            "Yes. WhatsApp the required quantity, city and PIN code to 7010400258, and our team will confirm current options, availability and delivery details.",
        },
        {
          question: "Is delivery available outside Tamil Nadu?",
          answer:
            "Delivery is available across permitted areas in India with a minimum order of ₹3,000. Delivery charge and timing will be confirmed for your destination.",
        },
      ]}
      relatedLinks={[
        { href: "/family-pack", label: "Family Pack Crackers" },
        { href: "/kids-pack", label: "Kids Pack Crackers" },
        { href: "/wholesale", label: "Sivakasi Crackers Wholesale" },
        { href: "/price-list", label: "Sivakasi Crackers Price List 2027" },
        { href: "/products", label: "Sivakasi Crackers Online" },
      ]}
    />
  );
}
