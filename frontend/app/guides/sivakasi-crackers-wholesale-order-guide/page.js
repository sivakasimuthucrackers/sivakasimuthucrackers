import GuidePage from "@/components/seo/GuidePage";
import { pageMetadata } from "@/constants/seo";

export const metadata = pageMetadata({
  title: "Sivakasi Crackers Wholesale Order Guide | Muthu Crackers",
  description:
    "A practical guide for shops and resellers sending a Sivakasi crackers wholesale enquiry: product list, quantity, city, PIN code and delivery confirmation.",
  path: "/guides/sivakasi-crackers-wholesale-order-guide",
});

export default function Page() {
  return (
    <GuidePage
      title="Sivakasi Crackers Wholesale Order Guide"
      intro="Wholesale enquiry seekiram confirm aaga, product list-oda quantity, shop location and delivery PIN code serthu anuppadhu mukkiyam."
      path="/guides/sivakasi-crackers-wholesale-order-guide"
      sections={[
        { title: "1. Prepare Your Product List", text: "Check the latest price list and catalogue first. Note the product names and expected quantities so our team can check stock and wholesale pricing accurately." },
        { title: "2. Send Shop and Destination Details", text: "WhatsApp your shop name, city, PIN code, selected products and quantities to 7010400258. This helps us confirm delivery availability, charge and timing for your destination." },
        { title: "3. Confirm Stock and Price", text: "Wholesale prices and stock can change by season and availability. Wait for our team to confirm the current details before making payment or finalising your order." },
        { title: "4. Visit or Call the Shop", text: "Sivakasi Muthu Crackers is at Konampatti, Sivakasi – 626189 and is open 9 am–9 pm every day. Call 9600333302 for wholesale assistance." },
      ]}
      relatedLinks={[
        { href: "/wholesale", label: "Sivakasi Crackers Wholesale" },
        { href: "/price-list", label: "Price List 2027" },
        { href: "/products", label: "Sivakasi Crackers Online" },
        { href: "/contact", label: "Crackers Shop in Sivakasi" },
      ]}
    />
  );
}
