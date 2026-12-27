import Link from "next/link";
import {
  FaClock,
  FaEnvelope,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaTruck,
  FaWhatsapp,
} from "react-icons/fa";
import { BUSINESS, pageMetadata } from "@/constants/seo";

export const metadata = pageMetadata({
  title: "Crackers Shop in Sivakasi | Sivakasi Muthu Crackers, Konampatti",
  description:
    "Visit Sivakasi Muthu Crackers, 3/270, H6, Near Sankari Marriage Hall, Opp. AJ Polytechnic College, Sattur Road, Konampatti, Sivakasi – 626189. Call 9600333302, WhatsApp 7010400258. Open 9 am–9 pm all days.",
  path: "/contact",
});

const mapEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(
  `Sivakasi Muthu Crackers, ${BUSINESS.address}`
)}&output=embed`;

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#080808] py-16 md:py-20">
      <div className="container">
        <section className="mx-auto max-w-4xl text-center">
          <p className="font-bold uppercase tracking-[4px] text-pink-500">
            Crackers Shop in Sivakasi
          </p>
          <h1 className="mt-3 text-4xl font-black md:text-6xl">
            Crackers Shop in Sivakasi
          </h1>
          <p className="mx-auto mt-6 max-w-3xl leading-8 text-gray-300">
            Sivakasi Muthu Crackers — {BUSINESS.tagline}. Visit our crackers
            shop near Sankari Marriage Hall, opposite AJ Polytechnic College,
            on Sattur Road, Konampatti. Family pack, gift box, kids pack and
            festival crackers are available.
          </p>
        </section>

        <section className="mx-auto mt-12 grid max-w-6xl gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
            <h2 className="text-2xl font-black">Shop Details</h2>

            <div className="mt-7 space-y-6 text-gray-300">
              <p className="flex items-start gap-4 leading-8">
                <FaMapMarkerAlt className="mt-2 shrink-0 text-pink-500" />
                <span>{BUSINESS.address}</span>
              </p>
              <p className="flex items-center gap-4">
                <FaClock className="shrink-0 text-pink-500" />
                <span>{BUSINESS.hours}</span>
              </p>
              <p className="flex items-start gap-4 leading-8">
                <FaTruck className="mt-2 shrink-0 text-pink-500" />
                <span>
                  Delivery across permitted areas in India. Minimum order ₹3,000.
                </span>
              </p>
              <a
                href={BUSINESS.phoneHref}
                className="flex items-center gap-4 hover:text-pink-500"
              >
                <FaPhoneAlt className="shrink-0 text-pink-500" />
                <span>{BUSINESS.phoneDisplay}</span>
              </a>
              <a
                href={BUSINESS.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 hover:text-green-500"
              >
                <FaWhatsapp className="shrink-0 text-green-500" />
                <span>{BUSINESS.whatsappDisplay}</span>
              </a>
              <a
                href={`mailto:${BUSINESS.email}`}
                className="flex items-start gap-4 break-all hover:text-pink-500"
              >
                <FaEnvelope className="mt-1 shrink-0 text-pink-500" />
                <span>{BUSINESS.email}</span>
              </a>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href={BUSINESS.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl bg-pink-600 px-6 py-3 font-black text-white hover:bg-pink-700"
              >
                Open Google Maps
              </a>
              <Link
                href="/price-list"
                className="rounded-xl border border-white/20 px-6 py-3 font-black text-white hover:border-pink-500 hover:text-pink-500"
              >
                Sivakasi Crackers Price List 2027
              </Link>
              <Link
                href="/track-order"
                className="rounded-xl border border-white/20 px-6 py-3 font-black text-white hover:border-pink-500 hover:text-pink-500"
              >
                Track Your Order
              </Link>
            </div>
          </div>

          <div className="min-h-[420px] overflow-hidden rounded-3xl border border-white/10 bg-white/5">
            <iframe
              title="Sivakasi Muthu Crackers location map"
              src={mapEmbedUrl}
              className="h-full min-h-[420px] w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </section>
      </div>
    </main>
  );
}
