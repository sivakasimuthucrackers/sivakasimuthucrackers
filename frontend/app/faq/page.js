import Link from "next/link";
import { BUSINESS, pageMetadata } from "@/constants/seo";

export const metadata = pageMetadata({
  title: "FAQ | Sivakasi Muthu Crackers – Delivery, Offer, Shop Hours",
  description:
    "Sivakasi Muthu Crackers FAQ: shop hours 9 am–9 pm all days, Delivery across permitted areas in India, minimum order ₹3,000 and up to 80% offer on selected products. Call 9600333302.",
  path: "/faq",
});

const faqs = [
  {
    question: "Kadai eppo thirandhirukkum?",
    answer:
      "Ella naalum, Sunday-um serthu, kaalai 9 mani mudhal iravu 9 mani varai kadai thirandhirukkum.",
  },
  {
    question: "Delivery enga ellam undu?",
    answer:
      "Delivery across permitted areas in India undu. Minimum order ₹3,000. Delivery charge and timing unga destination and order poruthu confirm seivom.",
  },
  {
    question: "Offer enna?",
    answer:
      "Selected products-il up to 80% offer undu. Order seiyum mun current offer price-a confirm seiyungal.",
  },
  {
    question: "Eppadi order seivathu?",
    answer:
      "Price list paarthu 9600333302 number-ku call seidhu alladhu 7010400258 number-ku WhatsApp seidhu order seiyalam.",
  },
  {
    question: "Kadai enga irukku?",
    answer: BUSINESS.address,
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

export default function FaqPage() {
  return (
    <main className="min-h-screen bg-[#080808] py-16 md:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="container">
        <section className="mx-auto max-w-4xl text-center">
          <p className="font-bold uppercase tracking-[4px] text-pink-500">
            Help & Information
          </p>
          <h1 className="mt-3 text-4xl font-black md:text-6xl">
            Adikkadi Kekkappadum Kelvigal (FAQ)
          </h1>
          <p className="mx-auto mt-6 max-w-3xl leading-8 text-gray-300">
            Sivakasi Muthu Crackers shop hours, delivery, offer and ordering
            details.
          </p>
        </section>

        <section className="mx-auto mt-12 max-w-4xl space-y-5">
          {faqs.map((faq) => (
            <article
              key={faq.question}
              className="rounded-3xl border border-white/10 bg-white/5 p-7"
            >
              <h2 className="text-xl font-black text-white">{faq.question}</h2>
              <p className="mt-3 leading-8 text-gray-300">{faq.answer}</p>
            </article>
          ))}
        </section>

        <section className="mx-auto mt-10 flex max-w-4xl flex-wrap justify-center gap-4">
          <Link
            href="/price-list"
            className="rounded-xl bg-pink-600 px-7 py-4 font-black text-white hover:bg-pink-700"
          >
            Sivakasi Crackers Price List 2027
          </Link>
          <a
            href={BUSINESS.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl bg-green-500 px-7 py-4 font-black text-white hover:bg-green-600"
          >
            WhatsApp: {BUSINESS.whatsappDisplay}
          </a>
        </section>
      </div>
    </main>
  );
}
