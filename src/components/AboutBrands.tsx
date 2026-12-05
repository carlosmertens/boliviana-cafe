import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { brandLook } from "@/components/HomeSections";
import type { Locale } from "@/i18n/routing";
import { partnerBrands, type PartnerBrand } from "@/lib/brands";
import { gallerySections } from "@/lib/gallery";

// One photo per brand story; no hands, no people (caraya-6 has a person in it).
const photoIds: Record<PartnerBrand["id"], string> = {
  carayaCoffee: "caraya-2",
  dieSeeleBoliviens: "die-seele-8",
  miskisimi: "miskisimi-7",
};

const wrap = "mx-auto max-w-7xl px-6 sm:px-10";
const heading =
  "font-display text-3xl font-bold tracking-tight text-balance sm:text-5xl";

/** Message strings mark paragraph breaks with a blank line. */
function Paragraphs({ text }: { text: string }) {
  return text
    .split("\n\n")
    .map((paragraph) => <p key={paragraph}>{paragraph}</p>);
}

function BrandBand({ brand, flip }: { brand: PartnerBrand; flip: boolean }) {
  const t = useTranslations(`about.brands.${brand.id}`);
  const tAbout = useTranslations("about");
  const locale = useLocale() as Locale;
  const photo = gallerySections
    .flatMap((section) => section.photos)
    .find((p) => p.id === photoIds[brand.id]);
  const links = [
    [brand.external.websiteUrl, tAbout("visitWebsite")],
    [brand.external.instagramUrl, tAbout("visitInstagram")],
  ];

  return (
    <article
      className={`grid text-white md:grid-cols-2 ${brandLook[brand.id].tone}`}
    >
      {photo && (
        <div
          className={`relative min-h-80 overflow-hidden md:min-h-[32rem] ${flip ? "md:order-last" : ""}`}
        >
          <Image
            src={photo.src}
            alt={photo.alt[locale]}
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            // miskisimi-7 has Instagram's carousel arrows baked in; zoom past them.
            className={`object-cover ${brand.id === "miskisimi" ? "scale-125" : ""}`}
          />
        </div>
      )}
      <div className="flex flex-col justify-center gap-4 px-6 py-14 sm:px-12 lg:px-20">
        <p className="font-semibold text-white/90">{t("chapterLabel")}</p>
        <h3 className={heading}>{t("name")}</h3>
        <p className="max-w-md text-lg text-white/90">{t("blurb")}</p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 pt-2">
          {links.map(([href, label]) => (
            <li key={href}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-control focus-visible:outline-boliviana-gold font-semibold underline underline-offset-4 outline-offset-4 focus-visible:outline-2"
              >
                {label}
                <span className="sr-only">: {t("name")}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

/** About page: opening, the story of the place, then one band per partner brand. */
export function AboutBrands() {
  const t = useTranslations("about");
  const tHome = useTranslations("home");
  const locale = useLocale() as Locale;
  // A wider shot of die-seele-3, with the table; its alt text fits both.
  const entrance = gallerySections
    .flatMap((section) => section.photos)
    .find((p) => p.id === "die-seele-3");

  return (
    <main id="main-content" className="flex-1">
      <header className="bg-boliviana-forest text-boliviana-salt">
        <div className={`${wrap} py-16 sm:py-24`}>
          <h1 className="font-display text-5xl leading-[0.98] font-bold tracking-tight text-balance sm:text-7xl">
            {t("title")}
          </h1>
          <p className="mt-6 max-w-xl text-xl text-balance">{t("lead")}</p>
        </div>
      </header>

      <div
        className={`${wrap} grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-2`}
      >
        <div className="max-w-prose space-y-5 text-lg leading-relaxed">
          <Paragraphs text={t("story")} />
        </div>
        {entrance && (
          <Image
            src="/images/home/front-cafe.jpg"
            alt={entrance.alt[locale]}
            width={1200}
            height={1600}
            sizes="(min-width: 640px) 512px, 100vw"
            className="h-auto w-full max-w-lg justify-self-center rounded-3xl"
          />
        )}
      </div>

      <section className="bg-boliviana-gold">
        <div
          className={`${wrap} font-display grid gap-8 py-16 text-xl leading-relaxed sm:py-24 lg:grid-cols-2 lg:gap-12`}
        >
          <Paragraphs text={t("storyDetail")} />
        </div>
      </section>

      <section>
        <h2 className={`${wrap} ${heading} py-16`}>{tHome("threeTitle")}</h2>
        {partnerBrands.map((brand, index) => (
          <BrandBand key={brand.id} brand={brand} flip={index % 2 === 1} />
        ))}
      </section>
    </main>
  );
}
