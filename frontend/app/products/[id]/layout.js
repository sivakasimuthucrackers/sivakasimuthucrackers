import { SITE_URL, pageMetadata } from "@/constants/seo";

const API_URL = "https://muthu-crackers-backend.onrender.com";

async function getProduct(id) {
  try {
    const response = await fetch(`${API_URL}/api/products/${id}`, {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(30000),
    });
    if (!response.ok) return null;
    const data = await response.json();
    return data.product || null;
  } catch {
    return null;
  }
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const product = await getProduct(id);

  if (!product) {
    return pageMetadata({
      title: "Sivakasi Crackers Product | Sivakasi Muthu Crackers",
      description:
        "View Sivakasi crackers, family packs, gift boxes and kids pack products from Sivakasi Muthu Crackers, Konampatti.",
      path: `/products/${id}`,
    });
  }

  const price = Number(product.offerPrice || 0);
  const description =
    product.description ||
    `${product.name} from Sivakasi Muthu Crackers, Konampatti, Sivakasi.${price ? ` Offer price ₹${price.toLocaleString("en-IN")}.` : ""} Delivery across permitted areas in India, minimum order ₹3,000.`;

  return {
    ...pageMetadata({
      title: `${product.name} | Sivakasi Muthu Crackers`,
      description,
      path: `/products/${id}`,
    }),
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: "Sivakasi Muthu Crackers",
      title: `${product.name} | Sivakasi Muthu Crackers`,
      description,
      url: `${SITE_URL}/products/${id}`,
      images: product.image ? [{ url: product.image, alt: product.name }] : [],
    },
  };
}

export default async function ProductLayout({ children, params }) {
  const { id } = await params;
  const product = await getProduct(id);

  if (!product) return children;

  const price = Number(product.offerPrice || 0);
  const inStock =
    product.isActive !== false && Number(product.stockQuantity || 0) > 0;
  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description || undefined,
    sku: product.productCode || undefined,
    category: product.category || undefined,
    image: product.image ? [product.image] : undefined,
    brand: {
      "@type": "Brand",
      name: "Sivakasi Muthu Crackers",
    },
    offers: price
      ? {
          "@type": "Offer",
          url: `${SITE_URL}/products/${id}`,
          priceCurrency: "INR",
          price,
          availability: inStock
            ? "https://schema.org/InStock"
            : "https://schema.org/OutOfStock",
          seller: {
            "@id": `${SITE_URL}/#business`,
          },
        }
      : undefined,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      {children}
    </>
  );
}
