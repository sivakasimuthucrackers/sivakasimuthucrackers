import Link from "next/link";
import { pageMetadata } from "@/constants/seo";

export const metadata = pageMetadata({
  title: "Sivakasi Crackers Guides | Sivakasi Muthu Crackers",
  description:
    "Useful Sivakasi crackers guides for family packs, wholesale orders and Delivery across permitted areas in India from Sivakasi Muthu Crackers, Konampatti.",
  path: "/guides",
});

const guides = [
  {
    href: "/guides/how-to-choose-family-pack-crackers",
    title: "How to Choose Family Pack Crackers",
    text: "Budget, family size, kids safety and price-list tips for choosing the right family pack.",
  },
  {
    href: "/guides/sivakasi-crackers-wholesale-order-guide",
    title: "Sivakasi Crackers Wholesale Order Guide",
    text: "What shops and resellers should send for a faster wholesale price and stock enquiry.",
  },
  {
    href: "/guides/crackers-delivery-in-india-guide",
    title: "Crackers Delivery in India Guide",
    text: "Minimum order, destination details and how delivery charge and timing are confirmed.",
  },
];

export default function GuidesPage() {
  return (
    <main className="min-h-screen bg-[#080808] py-16 md:py-20">
      <div className="container mx-auto max-w-5xl">
        <p className="text-center font-bold uppercase tracking-[4px] text-pink-500">
          Helpful Guides
        </p>
        <h1 className="mt-3 text-center text-4xl font-black md:text-6xl">
          Sivakasi Crackers Guides
        </h1>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {guides.map((guide) => (
            <Link
              key={guide.href}
              href={guide.href}
              className="rounded-3xl border border-white/10 bg-white/5 p-7 hover:border-pink-500"
            >
              <h2 className="text-xl font-black">{guide.title}</h2>
              <p className="mt-3 leading-7 text-gray-400">{guide.text}</p>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
