import Image from "next/image";
import { useFormatter, useLocale, useTranslations } from "next-intl";
import { brandLook } from "@/components/HomeSections";
import type { Locale } from "@/i18n/routing";
import type { PartnerBrand } from "@/lib/brands";
import { gallerySections } from "@/lib/gallery";
import {
  menuSections,
  type MenuCategory,
  type MenuItem,
  type MenuSection,
} from "@/lib/menu";

// One photo per brand; no hands, no people.
const photoIds: Record<PartnerBrand["id"], string> = {
  carayaCoffee: "caraya-1",
  dieSeeleBoliviens: "die-seele-1",
  miskisimi: "miskisimi-8",
};

const wrap = "mx-auto max-w-7xl px-6 sm:px-10";

function useEuro() {
  const format = useFormatter();
  return (value: number) =>
    format.number(value, { style: "currency", currency: "EUR" });
}

function MenuItemRow({ item }: { item: MenuItem }) {
  const locale = useLocale() as Locale;
  const t = useTranslations("menu");
  const tAllergens = useTranslations("menu.allergens");
  const euro = useEuro();
  const byGlass =
    item.priceGlass !== undefined && item.priceBottle !== undefined;

  return (
    <li className="py-3.5">
      <div className="flex items-baseline gap-3">
        <h4 className="text-lg font-semibold">{item.name[locale]}</h4>
        {item.price !== undefined && (
          <>
            {/* Dotted leader, so the eye stays on the right price. */}
            <span
              aria-hidden="true"
              className="border-boliviana-ink/25 min-w-6 flex-1 border-b-2 border-dotted"
            />
            <span className="font-display shrink-0 font-semibold tabular-nums">
              {euro(item.price)}
            </span>
          </>
        )}
      </div>
      {byGlass && (
        <p className="font-display flex gap-4 font-semibold tabular-nums">
          <span>
            {t("glass")} {euro(item.priceGlass!)}
          </span>
          <span>
            {t("bottle")} {euro(item.priceBottle!)}
          </span>
        </p>
      )}
      {item.featured && (
        <p className="bg-boliviana-gold mt-1 inline-block rounded-full px-2.5 py-0.5 text-xs font-bold">
          {t("featured")}
        </p>
      )}
      {item.subtitle && (
        <p className="text-boliviana-ink/70 text-sm italic">
          {item.subtitle[locale]}
        </p>
      )}
      {item.description && (
        <p className="text-boliviana-ink/80 mt-1 max-w-xl text-sm leading-relaxed">
          {item.description[locale]}
        </p>
      )}
      {item.allergens && item.allergens.length > 0 && (
        <p className="text-boliviana-ink/70 mt-1 text-xs font-medium">
          {item.allergens.map((key) => tAllergens(key)).join(" · ")}
        </p>
      )}
    </li>
  );
}

function MenuCategoryBlock({ category }: { category: MenuCategory }) {
  const locale = useLocale() as Locale;

  return (
    <div>
      <h3 className="font-display border-boliviana-ink border-b-2 pb-2 text-2xl font-bold">
        {category.title[locale]}
      </h3>
      {category.description && (
        <p className="text-boliviana-ink/80 mt-3 max-w-xl text-sm leading-relaxed">
          {category.description[locale]}
        </p>
      )}
      <ul className="mt-2">
        {category.items.map((item) => (
          <MenuItemRow key={item.id} item={item} />
        ))}
      </ul>
    </div>
  );
}

function MenuSectionBlock({ section }: { section: MenuSection }) {
  const locale = useLocale() as Locale;
  const t = useTranslations(`about.brands.${section.id}`);
  const photo = gallerySections
    .flatMap((gallery) => gallery.photos)
    .find((p) => p.id === photoIds[section.id]);

  return (
    <section
      id={section.id}
      aria-labelledby={`menu-${section.id}`}
      className={`${wrap} grid scroll-mt-16 items-start gap-10 py-12 sm:py-16 lg:grid-cols-[22rem_1fr] lg:gap-16`}
    >
      {/* Stays beside its own items while they scroll past. */}
      <div
        className={`overflow-hidden rounded-3xl text-white lg:sticky lg:top-36 ${brandLook[section.id].tone}`}
      >
        {photo && (
          <div className="relative aspect-[16/9] overflow-hidden lg:aspect-[4/3]">
            <Image
              src={photo.src}
              alt={photo.alt[locale]}
              fill
              sizes="(min-width: 1024px) 352px, 100vw"
              // miskisimi photos have Instagram's carousel arrows baked in.
              className={`object-cover ${section.id === "miskisimi" ? "scale-125" : ""}`}
            />
          </div>
        )}
        <div className="p-6">
          <p className="font-semibold text-white/90">{t("chapterLabel")}</p>
          <h2
            id={`menu-${section.id}`}
            className="font-display text-3xl font-bold tracking-tight"
          >
            {t("name")}
          </h2>
          <p className="mt-2 text-sm text-white/90">{section.intro[locale]}</p>
        </div>
      </div>

      <div className="space-y-12">
        {section.categories.map((category) => (
          <MenuCategoryBlock key={category.id} category={category} />
        ))}
      </div>
    </section>
  );
}

/** Menu page: intro, a jump bar, then the full menu per partner brand (coffee → food → wine). */
export function MenuBrands() {
  const t = useTranslations("menu");
  const tBrands = useTranslations("about.brands");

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

      <nav
        aria-label={t("title")}
        className="bg-boliviana-salt border-boliviana-ink/10 sticky top-18 z-30 border-b"
      >
        <ul className={`${wrap} flex gap-1.5 overflow-x-auto py-2.5`}>
          {menuSections.map(({ id }) => (
            <li key={id} className="shrink-0">
              <a
                href={`#${id}`}
                className={`focus-visible:outline-boliviana-forest block rounded-full px-3 py-1.5 text-sm font-semibold text-white outline-offset-1 hover:opacity-90 focus-visible:outline-2 ${brandLook[id].tone}`}
              >
                {tBrands(`${id}.name`)}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {menuSections.map((section) => (
        <MenuSectionBlock key={section.id} section={section} />
      ))}
    </main>
  );
}
