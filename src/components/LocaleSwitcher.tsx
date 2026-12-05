import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

const localeLabels: Record<(typeof routing.locales)[number], string> = {
  de: "Deutsch",
  en: "English",
  es: "Español",
};

/** All three languages side by side; the Link also remembers the choice. */
export function LocaleSwitcher() {
  const t = useTranslations("common");
  const locale = useLocale();
  const pathname = usePathname();

  return (
    <ul
      aria-label={t("language")}
      className="border-boliviana-ink/15 inline-flex gap-1 rounded-full border p-1"
    >
      {routing.locales.map((code) => (
        <li key={code}>
          <Link
            href={pathname}
            locale={code}
            hrefLang={code}
            aria-current={code === locale ? "true" : undefined}
            className={`focus-visible:outline-boliviana-forest block min-w-10 rounded-full px-2.5 py-1.5 text-center text-xs font-bold uppercase outline-offset-2 focus-visible:outline-2 ${
              code === locale
                ? "bg-boliviana-gold text-boliviana-ink"
                : "text-boliviana-ink/70 hover:bg-boliviana-ink/5 hover:text-boliviana-ink"
            }`}
          >
            {code}
            <span lang={code} className="sr-only">
              {" "}
              {localeLabels[code]}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
