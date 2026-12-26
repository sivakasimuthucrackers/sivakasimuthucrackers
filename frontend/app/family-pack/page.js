import LandingPage from "@/components/seo/LandingPage";
import { pageMetadata } from "@/constants/seo";

export const metadata = pageMetadata({
  title: "Family Pack Crackers in Sivakasi | Sivakasi Muthu Crackers",
  description:
    "Family pack crackers at Sivakasi Muthu Crackers, Konampatti, Sivakasi. Up to 80% offer on selected products, All India delivery, minimum order ₹3,000. WhatsApp 7010400258.",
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
          title: "All India Delivery",
          text: "All India delivery is available with a minimum order of ₹3,000.",
        },
      ]}
    />
  );
}
