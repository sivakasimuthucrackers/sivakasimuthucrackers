import GuidePage from "@/components/seo/GuidePage";
import { pageMetadata } from "@/constants/seo";

export const metadata = pageMetadata({
  title: "How to Choose Family Pack Crackers | Sivakasi Muthu Crackers",
  description:
    "Choose the right family pack crackers by budget, family size, kids safety and offer price. Download the Sivakasi crackers price list 2027.",
  path: "/guides/how-to-choose-family-pack-crackers",
});

export default function Page() {
  return (
    <GuidePage
      title="How to Choose Family Pack Crackers"
      intro="Family pack select pannum podhu budget mattum paakkaama, family size, kids irukkaangala, celebration type and safety ellame check pannanum."
      path="/guides/how-to-choose-family-pack-crackers"
      sections={[
        { title: "1. Start With Your Budget", text: "Download the Sivakasi Crackers Price List 2027 and compare MRP with the current offer price. Shortlist two or three packs within your budget before asking for availability." },
        { title: "2. Match the Pack to Your Family", text: "A small family may prefer a compact combo, while a larger celebration may need a bigger family pack with more variety. Check the product list instead of choosing only by pack name." },
        { title: "3. Keep Kids Safety First", text: "If children will take part, look at kids pack options separately and always keep adult supervision. Follow the safety instructions printed on every product." },
        { title: "4. Confirm Before Ordering", text: "WhatsApp your selected pack, city and PIN code to 7010400258. Our team will confirm current availability, offer price and delivery details. Minimum order is ₹3,000." },
      ]}
      relatedLinks={[
        { href: "/family-pack", label: "Family Pack Crackers" },
        { href: "/kids-pack", label: "Kids Pack Crackers" },
        { href: "/price-list", label: "Price List 2027" },
        { href: "/safety", label: "Safety Tips" },
      ]}
    />
  );
}
