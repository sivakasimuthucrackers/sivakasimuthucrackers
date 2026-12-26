import LandingPage from "@/components/seo/LandingPage";
import { pageMetadata } from "@/constants/seo";

export const metadata = pageMetadata({
  title: "Crackers Gift Box in Sivakasi | Sivakasi Muthu Crackers",
  description:
    "Crackers gift boxes for Deepavali and festivals from Sivakasi Muthu Crackers, Konampatti, Sivakasi. Up to 80% offer on selected products and All India delivery. Call 9600333302.",
  path: "/gift-box",
});

export default function GiftBoxPage() {
  return (
    <LandingPage
      eyebrow="Festival Gifting"
      title="Gift Box Crackers"
      intro="Nanbargal, uravinargal, office staff — ellarukkum gift kodukka etra crackers gift box vagaigal engalidam undu. Bulk and corporate order details-ku engalai thodarbu kollungal."
      points={[
        {
          title: "Gift Boxes",
          text: "Choose a crackers gift box for family, friends, staff and festival gifting.",
        },
        {
          title: "Bulk Enquiries",
          text: "For bulk or corporate gift box enquiries, call or WhatsApp our shop for current availability.",
        },
        {
          title: "All India Delivery",
          text: "All India delivery is available with a minimum order of ₹3,000.",
        },
      ]}
    />
  );
}
