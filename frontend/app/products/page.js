import Link from "next/link";
import ProductList from "@/components/products/ProductList";
import { pageMetadata } from "@/constants/seo";

export const metadata = pageMetadata({
  title: "Sivakasi Crackers Online Enquiry | Sivakasi Muthu Crackers Products",
  description:
    "Enquire about Sivakasi crackers online from Sivakasi Muthu Crackers, Konampatti. Family packs, gift boxes, kids crackers and festival pattasu with up to 80% offer on selected products and Delivery across permitted areas in India.",
  path: "/products",
});

export default function ProductsPage() {
  return (
    <main className="min-h-screen bg-[#080808] py-6 md:py-12">
      <div className="container">
        <div className="mb-4 text-center md:mb-8">
          <p className="font-bold uppercase tracking-[4px] text-pink-500">
            Factory Direct Price
          </p>

          <h1 className="mt-2 text-3xl font-black md:text-5xl">
            Sivakasi Crackers Online
          </h1>

          <p className="mx-auto mt-2 max-w-2xl text-sm text-gray-400 md:mt-4 md:text-base">
            Explore family packs, gift boxes, kids crackers and our complete
            Sivakasi pattasu catalogue.
          </p>
        </div>

        <ProductList />

        <section className="mx-auto mt-14 max-w-5xl rounded-3xl border border-white/10 bg-white/5 p-8 text-center">
          <h2 className="text-2xl font-black md:text-3xl">
            Enquire About Sivakasi Crackers Online
          </h2>
          <p className="mx-auto mt-4 max-w-3xl leading-8 text-gray-300">
            Product select panni price list check pannungal. Order confirm
            seiya 9600333302 number-ku call alladhu 7010400258 number-ku
            WhatsApp seiyungal. Delivery across permitted areas in India; minimum order
            ₹3,000. Delivery charge and timing unga destination poruthu
            confirm seivom.
          </p>
          <nav
            aria-label="Popular online cracker categories"
            className="mt-7 flex flex-wrap justify-center gap-3"
          >
            {[
              { href: "/family-pack", label: "Family Pack Crackers" },
              { href: "/gift-box", label: "Sivakasi Gift Box Crackers" },
              { href: "/kids-pack", label: "Kids Pack Crackers" },
              { href: "/wholesale", label: "Sivakasi Crackers Wholesale" },
              { href: "/price-list", label: "Sivakasi Crackers Price List 2027" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-full border border-white/15 bg-black/30 px-5 py-3 text-sm font-black text-white hover:border-pink-500 hover:text-pink-500"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </section>
      </div>
    </main>
  );
}
