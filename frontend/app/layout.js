import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import SiteChrome from "@/components/layout/SiteChrome";
import {
  BUSINESS,
  SITE_URL,
  localBusinessSchema,
  pageMetadata,
} from "@/constants/seo";

const homeMetadata = pageMetadata({
  title:
    "Sivakasi Muthu Crackers | Sivakasi Crackers Online Enquiry – Up to 80% Offer",
  description:
    "Sivakasi Muthu Crackers, Konampatti, Sivakasi. Family pack, gift box, kids pack and Deepavali crackers, up to 80% offer on selected products, Delivery across permitted areas in India. Call 9600333302, WhatsApp 7010400258. Open 9 am–9 pm all days.",
  path: "/",
});

export const metadata = {
  metadataBase: new URL(SITE_URL),
  ...homeMetadata,
  title: {
    default: homeMetadata.title,
    template: "%s",
  },
  applicationName: BUSINESS.name,
  authors: [{ name: BUSINESS.name, url: SITE_URL }],
  creator: BUSINESS.name,
  publisher: BUSINESS.name,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />
        <CartProvider>
          <SiteChrome>{children}</SiteChrome>
        </CartProvider>
      </body>
    </html>
  );
}
