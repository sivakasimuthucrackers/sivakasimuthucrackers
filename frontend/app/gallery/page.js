import Gallery from "@/components/home/Gallery";
import { pageMetadata } from "@/constants/seo";

export const metadata = pageMetadata({
  title: "Gallery | Sivakasi Muthu Crackers, Konampatti",
  description:
    "See photos from Sivakasi Muthu Crackers, Konampatti, Sivakasi — family packs, gift boxes, kids crackers and festival pattasu collections.",
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <main>
      <Gallery />
    </main>
  );
}
