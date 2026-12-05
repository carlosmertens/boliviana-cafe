import { useTranslations } from "next-intl";
import { brandLook } from "@/components/HomeSections";
import { partnerBrands } from "@/lib/brands";

/** Sticky links to the per-brand sections (ids = brand ids), used by Menu and Gallery. */
export function BrandJumpBar({ label }: { label: string }) {
  const t = useTranslations("about.brands");

  return (
    <nav
      aria-label={label}
      className="bg-boliviana-salt border-boliviana-ink/10 sticky top-18 z-30 border-b"
    >
      <ul className="mx-auto flex max-w-7xl gap-1.5 overflow-x-auto px-6 py-2.5 sm:px-10">
        {partnerBrands.map(({ id }) => (
          <li key={id} className="shrink-0">
            <a
              href={`#${id}`}
              className={`focus-visible:outline-boliviana-forest block rounded-full px-3 py-1.5 text-sm font-semibold text-white outline-offset-1 hover:opacity-90 focus-visible:outline-2 ${brandLook[id].tone}`}
            >
              {t(`${id}.name`)}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
