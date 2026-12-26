import ProductList from "@/components/products/ProductList";
import { pageMetadata } from "@/constants/seo";

export const metadata = pageMetadata({
  title: "Buy Sivakasi Crackers Online | Sivakasi Muthu Crackers Products",
  description:
    "Buy Sivakasi crackers online from Sivakasi Muthu Crackers, Konampatti. Family packs, gift boxes, kids crackers and festival pattasu with up to 80% offer on selected products and All India delivery.",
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
      </div>
    </main>
  );
}
