import Link from "next/link";
import { pageMetadata } from "@/constants/seo";
export const metadata = pageMetadata({
  title: "Crackers Delivery in India | Sivakasi Muthu Crackers",
  description:
    "Crackers delivery in India from Sivakasi Muthu Crackers, Konampatti, Sivakasi. Minimum order ₹3,000. Delivery charge and timing are confirmed for your destination.",
  path: "/shipping-policy",
});

export default function ShippingPolicyPage() {
  return (
    <main className="min-h-screen bg-[#080808] py-16">
      <div className="container max-w-4xl">
        <p className="font-bold uppercase tracking-[4px] text-pink-500">
          Delivery Across India
        </p>

        <h1 className="mt-3 text-4xl font-black md:text-6xl">
          Crackers Delivery in India
        </h1>

        <p className="mt-6 max-w-3xl leading-8 text-gray-300">
          Sivakasi Muthu Crackers offers crackers delivery across India for
          eligible orders. Send your city and PIN code on WhatsApp so our team
          can confirm delivery availability, charge and timing for your
          destination.
        </p>

        <div className="mt-10 space-y-8 rounded-3xl border border-white/10 bg-white/5 p-8 text-gray-300">

          <section>
            <h2 className="text-2xl font-black text-white">
              1. Delivery Locations
            </h2>

            <p className="mt-3 leading-8">
              Delivery is available across permitted areas in India, subject to permitted areas, transport
              regulations and local government guidelines. We do not dispatch to areas where cracker sale or transport is restricted. This website accepts enquiries only; please do not pay until our team confirms your enquiry. The minimum order
              is ₹3,000.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-black text-white">
              2. Delivery Time
            </h2>

            <p className="mt-3 leading-8">
              Delivery time depends on your location, transport availability,
              seasonal demand and order volume.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-black text-white">
              3. Shipping Charges
            </h2>

            <p className="mt-3 leading-8">
              Shipping charges are calculated based on the delivery location,
              order quantity and transport provider.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-black text-white">
              4. Order Tracking
            </h2>

            <p className="mt-3 leading-8">
              Customers can contact us by phone or WhatsApp to know the
              current delivery status.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-black text-white">
              5. Contact Details
            </h2>

            <div className="mt-3 space-y-2">
              <p>
3/270, H6, Near Sankari Marriage Hall, Opp. AJ Polytechnic College, Sattur Road, Konampatti, Sivakasi – 626189, Virudhunagar District, Tamil Nadu
              </p>

              <p>Phone : +91 96003 33302</p>

              <p>WhatsApp : +91 70104 00258</p>

              <p>Email : sivakasimuthucrackers@gmail.com</p>

              <p>GSTIN : 33CFNPM5329G3Z9</p>

            </div>

          </section>

          <section>
            <h2 className="text-2xl font-black text-white">
              6. How to Enquire
            </h2>
            <p className="mt-3 leading-8">
              Check the price list, choose your products, then WhatsApp your
              city, PIN code and order list to 7010400258. Our team will
              confirm the next steps before order confirmation.
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <Link
                href="/price-list"
                className="rounded-xl bg-pink-600 px-6 py-3 font-black text-white hover:bg-pink-700"
              >
                Sivakasi Crackers Price List 2027
              </Link>
              <Link
                href="/products"
                className="rounded-xl border border-white/20 px-6 py-3 font-black text-white hover:border-pink-500 hover:text-pink-500"
              >
                Sivakasi Crackers Online
              </Link>
            </div>
          </section>

        </div>
      </div>
    </main>
  );
}