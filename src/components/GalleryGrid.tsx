import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { BrandJumpBar } from "@/components/BrandJumpBar";
import { brandLook } from "@/components/HomeSections";
import type { Locale } from "@/i18n/routing";
import { partnerBrands } from "@/lib/brands";
import {
  gallerySections,
  type GalleryPhoto,
  type GallerySection,
} from "@/lib/gallery";

const wrap = "mx-auto max-w-7xl px-6 sm:px-10";
const ring =
  "rounded-control focus-visible:outline-boliviana-forest outline-offset-4 focus-visible:outline-2";

function GalleryPhotoCard({
  photo,
  eager,
}: {
  photo: GalleryPhoto;
  /** For the photos visible on load: lazy loading would delay them. */
  eager: boolean;
}) {
  const t = useTranslations("gallery");
  const locale = useLocale() as Locale;

  return (
    <li className="mb-3 break-inside-avoid sm:mb-4">
      <a
        href={photo.instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${photo.alt[locale]} — ${t("viewOnInstagram")}`}
        className="focus-visible:outline-boliviana-forest block overflow-hidden rounded-2xl outline-offset-2 focus-visible:outline-2"
      >
        <Image
          src={photo.src}
          alt={photo.alt[locale]}
          width={photo.width}
          height={photo.height}
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : "auto"}
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
          className="h-auto w-full transition-transform duration-300 hover:scale-105 motion-reduce:transition-none"
        />
      </a>
    </li>
  );
}

function GallerySectionBlock({
  section,
  first,
}: {
  section: GallerySection;
  first: boolean;
}) {
  const t = useTranslations(`about.brands.${section.id}`);
  const brand = partnerBrands.find((b) => b.id === section.id)!;

  return (
    <section
      id={section.id}
      aria-labelledby={`gallery-${section.id}`}
      className="scroll-mt-16"
    >
      <div className={`${wrap} pt-12 pb-4 sm:pt-16`}>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            {/* The brand colour, as an accent only. */}
            <span
              aria-hidden="true"
              className={`mb-4 block h-1.5 w-16 rounded-full ${brandLook[section.id].tone}`}
            />
            <p className="text-boliviana-ink/70 font-semibold">
              {t("chapterLabel")}
            </p>
            <h2
              id={`gallery-${section.id}`}
              className="font-display text-3xl font-bold tracking-tight sm:text-5xl"
            >
              {t("name")}
            </h2>
          </div>
          <a
            href={brand.external.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`${ring} font-semibold underline underline-offset-4`}
          >
            {brand.external.instagramHandle}
          </a>
        </div>

        <ul className="mt-8 columns-2 gap-3 sm:columns-3 sm:gap-4 lg:columns-4">
          {section.photos.map((photo, index) => (
            <GalleryPhotoCard
              key={photo.id}
              photo={photo}
              // The tops of both phone columns (CSS columns fill downwards).
              eager={
                first &&
                (index === 0 || index === Math.ceil(section.photos.length / 2))
              }
            />
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Gallery page: curated Instagram photos per partner brand (coffee → food → wine). */
export function GalleryGrid() {
  const t = useTranslations("gallery");

  return (
    <main id="main-content" className="flex-1">
      <header className="bg-boliviana-forest text-boliviana-salt">
        <div className={`${wrap} py-14 sm:py-20`}>
          <h1 className="font-display text-5xl leading-[0.98] font-bold tracking-tight sm:text-7xl">
            {t("title")}
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-balance">{t("intro")}</p>
        </div>
      </header>

      <BrandJumpBar label={t("title")} />

      {gallerySections.map((section, index) => (
        <GallerySectionBlock
          key={section.id}
          section={section}
          first={index === 0}
        />
      ))}
    </main>
  );
}
