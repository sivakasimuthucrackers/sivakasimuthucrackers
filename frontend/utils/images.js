export function optimizeImageUrl(url, width = 800) {
  if (!url) return "";

  if (url.includes("res.cloudinary.com") && url.includes("/upload/")) {
    return url.replace(
      "/upload/",
      `/upload/f_auto,q_auto,w_${width},c_limit/`
    );
  }

  return url;
}

export function productImageAlt(product) {
  const name = product?.name || "Sivakasi crackers";
  const category = product?.category ? ` ${product.category}` : "";
  return `${name}${category} at Sivakasi Muthu Crackers`;
}
