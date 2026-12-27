import LandingPage from "@/components/seo/LandingPage";
import { pageMetadata } from "@/constants/seo";

export const metadata = pageMetadata({
  title: "Kids Pack Crackers in Sivakasi | Sivakasi Muthu Crackers",
  description:
    "Kids pack crackers at Sivakasi Muthu Crackers, Konampatti, Sivakasi. Up to 80% offer on selected products, Delivery across permitted areas in India, minimum order ₹3,000. WhatsApp 7010400258.",
  path: "/kids-pack",
});

export default function KidsPackPage() {
  return (
    <LandingPage
      eyebrow="Kids Celebration"
      title="Kids Pack Crackers"
      intro="Kuzhandhaigalukku etra kids pack vagaigal Sivakasi Muthu Crackers-il kidaikkum. Pattasu vedikkum podhu periyavargal kankaanippu avasiyam; safety instructions-a kandippaaga pinpatravum."
      points={[
        {
          title: "Kids Packs",
          text: "Browse kids crackers and kids zone products in the latest catalogue.",
        },
        {
          title: "Adult Supervision",
          text: "Children should always be supervised by adults while using crackers.",
        },
        {
          title: "Delivery Across India",
          text: "Delivery is available across permitted areas in India with a minimum order of ₹3,000.",
        },
      ]}
      sections={[
        {
          title: "Kids Crackers with Safety First",
          text: "Choose kids pack options from the latest catalogue and always follow the safety instructions on each product. Adults should supervise children at all times and keep crackers away from children when not in use.",
        },
      ]}
      faqs={[
        {
          question: "Where can I see kids pack prices?",
          answer:
            "Download the Sivakasi crackers price list 2027 to check available kids pack options, MRP and offer prices.",
        },
        {
          question: "Is adult supervision required?",
          answer:
            "Yes. Children should always be supervised by adults while using crackers, and product safety instructions must be followed.",
        },
      ]}
      relatedLinks={[
        { href: "/family-pack", label: "Family Pack Crackers" },
        { href: "/gift-box", label: "Sivakasi Gift Box Crackers" },
        { href: "/safety", label: "Cracker Safety Tips" },
        { href: "/price-list", label: "Sivakasi Crackers Price List 2027" },
      ]}
    />
  );
}
