import Link from "next/link";
import { BUSINESS, SITE_URL } from "@/constants/seo";

export default function GuidePage({ title, intro, path, sections, relatedLinks }) {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description: intro,
    mainEntityOfPage: `${SITE_URL}${path}`,
    author: { "@type": "Organization", name: BUSINESS.name },
    publisher: { "@type": "Organization", name: BUSINESS.name },
  };

  return (
    <main className="min-h-screen bg-[#080808] py-16 md:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <article className="container mx-auto max-w-4xl">
        <p className="text-center font-bold uppercase tracking-[4px] text-pink-500">
          Sivakasi Crackers Guide
        </p>
        <h1 className="mt-3 text-center text-4xl font-black md:text-6xl">
          {title}
        </h1>
        <p className="mx-auto mt-6 max-w-3xl text-center text-lg leading-8 text-gray-300">
          {intro}
        </p>

        <div className="mt-12 space-y-6">
          {sections.map((section) => (
            <section
              key={section.title}
              className="rounded-3xl border border-white/10 bg-white/5 p-8"
            >
              <h2 className="text-2xl font-black">{section.title}</h2>
              <p className="mt-4 leading-8 text-gray-300">{section.text}</p>
            </section>
          ))}
        </div>

        <nav
          aria-label="Related pages"
          className="mt-12 flex flex-wrap justify-center gap-3"
        >
          {relatedLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-black hover:border-pink-500 hover:text-pink-500"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <section className="mt-12 rounded-3xl border border-pink-500/20 bg-gradient-to-br from-white/10 to-white/5 p-8 text-center">
          <h2 className="text-2xl font-black">Need Help Choosing?</h2>
          <p className="mx-auto mt-4 max-w-2xl leading-8 text-gray-300">
            Call {BUSINESS.phoneDisplay} or WhatsApp {BUSINESS.whatsappDisplay}.
            Shop open {BUSINESS.hours}. Delivery across permitted areas in India, minimum
            order ₹3,000.
          </p>
        </section>
      </article>
    </main>
  );
}
