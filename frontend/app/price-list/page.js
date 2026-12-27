"use client";

import { useEffect, useState } from "react";
import {
  FaDownload,
  FaFileExcel,
  FaWhatsapp,
} from "react-icons/fa";

const API_URL = "https://muthu-crackers-backend.onrender.com";

export default function PriceListPage() {
  const [filePath, setFilePath] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadPriceList() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(`${API_URL}/api/import/price-list`, {
          cache: "no-store",
        });

        const data = await response.json();

        if (!response.ok || !data.excelUrl) {
          throw new Error(data.message || "Price list is not available");
        }

        // Add a timestamp so the browser/CDN does not reuse an old cached file.
        const separator = data.excelUrl.includes("?") ? "&" : "?";
        setFilePath(`${data.excelUrl}${separator}v=${Date.now()}`);
      } catch (err) {
        setError(err.message || "Unable to load the latest price list");
      } finally {
        setLoading(false);
      }
    }

    loadPriceList();
  }, []);

  return (
    <main className="min-h-screen bg-[#080808] py-16 md:py-20">
      <div className="container">
        <section className="mx-auto max-w-4xl rounded-3xl border border-pink-500/20 bg-gradient-to-br from-white/10 to-white/5 p-8 text-center shadow-2xl md:p-12">
          <FaFileExcel className="mx-auto text-7xl text-green-500" />

          <p className="mt-6 font-bold uppercase tracking-[4px] text-pink-500">
            2027 Catalogue
          </p>

          <h1 className="mt-3 text-4xl font-black md:text-5xl">
            Sivakasi Crackers Price List 2027
          </h1>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-gray-400">
            Download the Sivakasi crackers price list 2027 with product
            names, categories, MRP and offer prices. Family pack, gift box,
            kids pack and festival pattasu prices check panna indha catalogue
            use pannungal. Delivery is available across permitted areas in India with a minimum
            order of ₹3,000.
          </p>

          {error && (
            <p className="mx-auto mt-6 max-w-xl rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-red-300">
              {error}
            </p>
          )}

          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <a
              href={filePath || "#"}
              target="_blank"
              rel="noopener noreferrer"
              aria-disabled={!filePath}
              onClick={(event) => {
                if (!filePath) event.preventDefault();
              }}
              className={`inline-flex items-center gap-3 rounded-xl px-8 py-4 font-black text-white ${
                filePath
                  ? "bg-pink-600 hover:bg-pink-700"
                  : "cursor-not-allowed bg-gray-600"
              }`}
            >
              <FaDownload />
              {loading ? "Loading Price List..." : "Download Price List"}
            </a>

            <a
              href="https://wa.me/917010400258"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 rounded-xl bg-green-500 px-8 py-4 font-black text-white hover:bg-green-600"
            >
              <FaWhatsapp />
              Request on WhatsApp
            </a>
          </div>
        </section>

        <section className="mx-auto mt-10 grid max-w-5xl gap-6 md:grid-cols-3">
          {[
            {
              title: "Check MRP & Offer Price",
              text: "Compare product names, categories, MRP and current offer prices before placing your order.",
            },
            {
              title: "Choose Your Pack",
              text: "Family pack, gift box, kids pack and individual festival crackers are listed in the catalogue.",
            },
            {
              title: "Confirm on WhatsApp",
              text: "Send your selected products, city and PIN code to 7010400258. Our team will confirm availability and delivery details.",
            },
          ].map((item) => (
            <article
              key={item.title}
              className="rounded-3xl border border-white/10 bg-white/5 p-7"
            >
              <h2 className="text-xl font-black">{item.title}</h2>
              <p className="mt-3 leading-7 text-gray-400">{item.text}</p>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}
