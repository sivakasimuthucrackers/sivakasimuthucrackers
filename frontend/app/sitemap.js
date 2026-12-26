import { SITE_URL } from "@/constants/seo";

const API_URL = "https://muthu-crackers-backend.onrender.com";

const staticPages = [
  { path: "", changeFrequency: "weekly", priority: 1 },
  { path: "/products", changeFrequency: "daily", priority: 0.9 },
  { path: "/price-list", changeFrequency: "weekly", priority: 0.9 },
  { path: "/family-pack", changeFrequency: "weekly", priority: 0.85 },
  { path: "/gift-box", changeFrequency: "weekly", priority: 0.85 },
  { path: "/kids-pack", changeFrequency: "weekly", priority: 0.85 },
  { path: "/wholesale", changeFrequency: "weekly", priority: 0.85 },
  { path: "/offers", changeFrequency: "weekly", priority: 0.8 },
  { path: "/contact", changeFrequency: "monthly", priority: 0.8 },
  { path: "/faq", changeFrequency: "monthly", priority: 0.75 },
  { path: "/guides", changeFrequency: "monthly", priority: 0.7 },
  { path: "/guides/how-to-choose-family-pack-crackers", changeFrequency: "monthly", priority: 0.65 },
  { path: "/guides/sivakasi-crackers-wholesale-order-guide", changeFrequency: "monthly", priority: 0.65 },
  { path: "/guides/crackers-delivery-in-india-guide", changeFrequency: "monthly", priority: 0.65 },
  { path: "/about", changeFrequency: "monthly", priority: 0.65 },
  { path: "/gallery", changeFrequency: "monthly", priority: 0.6 },
  { path: "/safety", changeFrequency: "monthly", priority: 0.6 },
  { path: "/shipping-policy", changeFrequency: "monthly", priority: 0.75 },
  { path: "/refund-policy", changeFrequency: "yearly", priority: 0.4 },
  { path: "/terms", changeFrequency: "yearly", priority: 0.4 },
  { path: "/privacy", changeFrequency: "yearly", priority: 0.4 },
];

async function fetchProductPage(page) {
  const response = await fetch(
    `${API_URL}/api/products?page=${page}&limit=100`,
    {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(30000),
    }
  );

  if (!response.ok) {
    throw new Error(`Product sitemap request failed: ${response.status}`);
  }

  return response.json();
}

async function getProductPages() {
  try {
    const firstPage = await fetchProductPage(1);
    let products = firstPage.products || [];
    const totalPages = Number(firstPage.pages || 1);

    if (totalPages > 1) {
      const remainingPages = await Promise.all(
        Array.from({ length: totalPages - 1 }, (_, index) =>
          fetchProductPage(index + 2)
        )
      );
      remainingPages.forEach((page) => {
        products = products.concat(page.products || []);
      });
    }

    const uniqueProducts = Array.from(
      new Map(
        products
          .filter((product) => product?._id && product.isActive !== false)
          .map((product) => [product._id, product])
      ).values()
    );

    return uniqueProducts.map((product) => {
      const modified = new Date(product.updatedAt || product.createdAt);
      return {
        url: `${SITE_URL}/products/${product._id}`,
        lastModified: Number.isNaN(modified.getTime())
          ? new Date()
          : modified,
        changeFrequency: "weekly",
        priority: 0.6,
      };
    });
  } catch {
    return [];
  }
}

export default async function sitemap() {
  const now = new Date();
  const pages = staticPages.map((page) => ({
    url: `${SITE_URL}${page.path}`,
    lastModified: now,
    changeFrequency: page.changeFrequency,
    priority: page.priority,
  }));
  const productPages = await getProductPages();

  return [...pages, ...productPages];
}
