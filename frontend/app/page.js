import Link from "next/link";
import Hero from "@/components/home/Hero";
import BrandSection from "@/components/home/BrandSection";
import Features from "@/components/home/Features";
import Categories from "@/components/home/Categories";
import Offers from "@/components/home/Offers";
import BestSellers from "@/components/home/BestSellers";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import SafetyNote from "@/components/home/SafetyNote";
import Testimonials from "@/components/home/Testimonials";
import Gallery from "@/components/home/Gallery";
import WhatsAppCTA from "@/components/home/WhatsAppCTA";
import FeaturedCollections from "@/components/home/FeaturedCollections";
import { BUSINESS, pageMetadata } from "@/constants/seo";

export const metadata = pageMetadata({
  title: "Sivakasi Crackers | Sivakasi Muthu Crackers – Up to 80% Offer",
  description:
    "Sivakasi Muthu Crackers, Konampatti, Sivakasi. Family pack, gift box, kids pack and Deepavali crackers, up to 80% offer on selected products, Delivery across permitted areas in India. Call 9600333302, WhatsApp 7010400258. Open 9 am–9 pm all days.",
  path: "/",
});

const seoLinks = [
  { href: "/family-pack", label: "Family Pack Crackers" },
  { href: "/gift-box", label: "Gift Box Crackers" },
  { href: "/kids-pack", label: "Kids Pack Crackers" },
  { href: "/wholesale", label: "Wholesale Crackers" },
  { href: "/products", label: "Sivakasi Crackers Online" },
  { href: "/price-list", label: "Sivakasi Crackers Price List 2027" },
  { href: "/contact", label: "Crackers Shop in Sivakasi" },
  { href: "/shipping-policy", label: "Crackers Delivery in India" },
  { href: "/about", label: "Sivakasi Fireworks" },
  { href: "/faq", label: "Delivery & Offer FAQ" },
  { href: "/guides", label: "Sivakasi Crackers Guides" },
];

export default function Home() {
  return (
    <main>
      <Hero />
      <BrandSection />
      <Features />
      <FeaturedCollections />
      <Categories />
      <Offers />
      <BestSellers />
      <WhyChooseUs />
      <SafetyNote />
      <Testimonials />
      <Gallery />
      <section className="bg-[#080808] py-14 text-white">
        <div className="container mx-auto max-w-5xl text-center">
          <p className="font-bold uppercase tracking-[4px] text-pink-500">
            Fun Begins With Us
          </p>
          <h2 className="mt-3 text-3xl font-black md:text-5xl">
            Sivakasi Crackers at Sivakasi Muthu Crackers
          </h2>
          <p className="mx-auto mt-5 max-w-3xl leading-8 text-gray-300">
            Konampatti, Sivakasi-il irukkura Sivakasi Muthu Crackers-il family
            pack, gift box, kids pack matrum ella vidhamaana pattasu vagaigalum
            kidaikkum. Selected products-il up to 80% offer, All India
            delivery-um undu. Minimum order ₹3,000. Kadai ella naalum kaalai 9
            mani mudhal iravu 9 mani varai thirandhirukkum.
          </p>
          <p className="mx-auto mt-4 max-w-3xl leading-8 text-gray-400">
            {BUSINESS.address}. Call {BUSINESS.phoneDisplay} or WhatsApp{" "}
            {BUSINESS.whatsappDisplay}.
          </p>
          <nav
            aria-label="Popular cracker categories"
            className="mt-8 flex flex-wrap justify-center gap-3"
          >
            {seoLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-black text-white hover:border-pink-500 hover:text-pink-500"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </section>
      <WhatsAppCTA />
    </main>
  );
}
