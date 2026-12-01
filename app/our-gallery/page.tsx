
import GallerySection from "@/app/components/gallery/GallerySection";
import template from "@/app/data/template.json";
import type { GalleryPageData } from "@/app/types/template.type";
import InnerPageBanner from "../components/InnerPageBanner";

const galleryData = template.siteContent.gallery;

export const metadata = {
  title: "Gallery | Change starts with showing up",
  description:
    "Explore the people, communities, and stories behind the work of Change starts with showing up."
};

const data = galleryData as GalleryPageData;

export default function GalleryPage() {
  return (
    <main className="">
       <InnerPageBanner data={data.galleryHero} />
      <GallerySection data={data.gallerySection} />
    </main>
  );
}
