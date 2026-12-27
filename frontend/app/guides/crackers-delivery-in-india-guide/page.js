import GuidePage from "@/components/seo/GuidePage";
import { pageMetadata } from "@/constants/seo";

export const metadata = pageMetadata({
  title: "Crackers Delivery in India Guide | Sivakasi Muthu Crackers",
  description:
    "How crackers delivery in India works at Sivakasi Muthu Crackers: ₹3,000 minimum order, city and PIN code enquiry, delivery charge and timing confirmation.",
  path: "/guides/crackers-delivery-in-india-guide",
});

export default function Page() {
  return (
    <GuidePage
      title="Crackers Delivery in India Guide"
      intro="Delivery across permitted areas in India. Aana delivery charge and timing destination, order size and transport availability poruthu maarum."
      path="/guides/crackers-delivery-in-india-guide"
      sections={[
        { title: "1. Check the Minimum Order", text: "The minimum order is ₹3,000. Use the latest price list to select products and estimate your order value before sending the enquiry." },
        { title: "2. Send City and PIN Code", text: "WhatsApp your selected products, city and PIN code to 7010400258. Our team will check whether delivery can be arranged for your destination." },
        { title: "3. Confirm Charge and Timing", text: "Delivery charge and timing depend on location, order quantity, transport availability and local rules. Our team will confirm these details before order confirmation." },
        { title: "4. Track Your Order", text: "After ordering, contact us by phone or WhatsApp for delivery status. You can also use the Track Your Order page when your order details are available." },
      ]}
      relatedLinks={[
        { href: "/shipping-policy", label: "Crackers Delivery in India" },
        { href: "/price-list", label: "Price List 2027" },
        { href: "/products", label: "Sivakasi Crackers Online" },
        { href: "/track-order", label: "Track Your Order" },
      ]}
    />
  );
}
