import { memo } from "react";
import { Image } from "@/components/ui/image";

const PHOTOS = [
  {
    src: "https://base44.app/api/apps/6afb995f762d71e4f1d5cfa4/files/mp/public/6afb995f762d71e4f1d5cfa4/d19229e42_408d1896c_image.png",
    alt: "The Elite Motors Inc. shop in Mission Viejo with Mercedes-Benz cars parked out front",
  },
  {
    src: "https://base44.app/api/apps/6afb995f762d71e4f1d5cfa4/files/mp/public/6afb995f762d71e4f1d5cfa4/0e26b013c_e23b09a8c_image.png",
    alt: "A Mercedes-Benz SUV raised on a lift inside the Elite Motors service bay",
  },
  {
    src: "https://base44.app/api/apps/6afb995f762d71e4f1d5cfa4/files/mp/public/6afb995f762d71e4f1d5cfa4/c27700948_4afba174c_image.png",
    alt: "An Elite Motors technician inspecting the engine of a Mercedes-Benz convertible",
  },
];

function ShopPhotos() {
  return (
    <ul className="mb-10 grid grid-cols-3 gap-2 sm:gap-3">
      {PHOTOS.map((photo) => (
        <li key={photo.src} className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
          <Image
            src={photo.src}
            alt={photo.alt}
            fittingType="fill"
            className="aspect-[4/3] h-full w-full"
          />
        </li>
      ))}
    </ul>
  );
}

export default memo(ShopPhotos);