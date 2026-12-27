import Link from "next/link";
import { FaArrowRight, FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
import { BUSINESS } from "@/constants/seo";

export default function LandingPage({
  eyebrow,
  title,
  intro,
  points,
  sections = [],
  faqs = [],
  relatedLinks = [],
}) {
  const faqSchema =
    faqs.length > 0
      ? {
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
        }
      : null;

  return (
    <main className="min-h-screen bg-[#080808] py-16 md:py-20">
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
      <div className="container">
        <section className="mx-auto max-w-4xl text-center">
          <p className="font-bold uppercase tracking-[4px] text-pink-500">
            {eyebrow}
          </p>
          <h1 className="mt-3 text-4xl font-black md:text-6xl">{title}</h1>
          <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-gray-300 md:text-lg">
            {intro}
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 rounded-xl bg-pink-600 px-7 py-4 font-black text-white hover:bg-pink-700"
            >
              View Products <FaArrowRight />
            </Link>
            <Link
              href="/price-list"
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-7 py-4 font-black text-white hover:border-pink-500 hover:text-pink-500"
            >
              Sivakasi Crackers Price List 2027
            </Link>
            <a
              href={BUSINESS.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-green-500 px-7 py-4 font-black text-white hover:bg-green-600"
            >
              <FaWhatsapp /> WhatsApp Order
            </a>
          </div>
        </section>

        <section className="mx-auto mt-14 grid max-w-5xl gap-6 md:grid-cols-3">
          {points.map((point) => (
            <article
              key={point.title}
              className="rounded-3xl border border-white/10 bg-white/5 p-7"
            >
              <h2 className="text-xl font-black text-white">{point.title}</h2>
              <p className="mt-3 leading-7 text-gray-400">{point.text}</p>
            </article>
          ))}
        </section>

        {sections.length > 0 && (
          <section className="mx-auto mt-12 max-w-5xl space-y-6">
            {sections.map((section) => (
              <article
                key={section.title}
                className="rounded-3xl border border-white/10 bg-white/5 p-8"
              >
                <h2 className="text-2xl font-black text-white">
                  {section.title}
                </h2>
                <p className="mt-4 leading-8 text-gray-300">{section.text}</p>
              </article>
            ))}
          </section>
        )}

        {faqs.length > 0 && (
          <section className="mx-auto mt-12 max-w-5xl">
            <h2 className="text-center text-3xl font-black">
              Frequently Asked Questions
            </h2>
            <div className="mt-8 space-y-5">
              {faqs.map((faq) => (
                <article
                  key={faq.question}
                  className="rounded-3xl border border-white/10 bg-white/5 p-7"
                >
                  <h3 className="text-xl font-black text-white">
                    {faq.question}
                  </h3>
                  <p className="mt-3 leading-8 text-gray-300">{faq.answer}</p>
                </article>
              ))}
            </div>
          </section>
        )}

        {relatedLinks.length > 0 && (
          <nav
            aria-label="Related cracker pages"
            className="mx-auto mt-12 flex max-w-5xl flex-wrap justify-center gap-3"
          >
            {relatedLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-black text-white hover:border-pink-500 hover:text-pink-500"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        )}

        <section className="mx-auto mt-12 max-w-5xl rounded-3xl border border-pink-500/20 bg-gradient-to-br from-white/10 to-white/5 p-8 text-center">
          <h2 className="text-2xl font-black md:text-3xl">
            Sivakasi Muthu Crackers, Konampatti
          </h2>
          <p className="mx-auto mt-4 max-w-3xl leading-8 text-gray-300">
            {BUSINESS.address}. Open {BUSINESS.hours}. Up to 80% offer on
            selected products, Delivery across permitted areas in India, minimum order
            ₹3,000.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-4">
            <a
              href={BUSINESS.phoneHref}
              className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-black text-black hover:bg-gray-100"
            >
              <FaPhoneAlt /> {BUSINESS.phoneDisplay}
            </a>
            <a
              href={BUSINESS.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-green-500 px-6 py-3 font-black text-white hover:bg-green-600"
            >
              <FaWhatsapp /> {BUSINESS.whatsappDisplay}
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}
