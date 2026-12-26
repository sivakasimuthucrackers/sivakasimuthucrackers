import LandingPage from "@/components/seo/LandingPage";
import { pageMetadata } from "@/constants/seo";

export const metadata = pageMetadata({
  title: "Kids Pack Crackers in Sivakasi | Sivakasi Muthu Crackers",
  description:
    "Kids pack crackers at Sivakasi Muthu Crackers, Konampatti, Sivakasi. Up to 80% offer on selected products, All India delivery, minimum order ₹3,000. WhatsApp 7010400258.",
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
          title: "All India Delivery",
          text: "All India delivery is available with a minimum order of ₹3,000.",
        },
      ]}
    />
  );
}
