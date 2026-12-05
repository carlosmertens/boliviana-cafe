"use client";

import { Menu, X } from "lucide-react";
import { useTranslations } from "next-intl";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Link, usePathname } from "@/i18n/navigation";
import { LocaleSwitcher } from "@/components/LocaleSwitcher";

const navItems = ["about", "menu", "events", "gallery", "contact"] as const;

const ring =
  "focus-visible:outline-boliviana-forest outline-offset-2 focus-visible:outline-2";
const idle =
  "text-boliviana-ink/80 hover:bg-boliviana-ink/5 hover:text-boliviana-ink";
const active = "bg-boliviana-forest text-boliviana-salt";

/** A coffee bean, for the café's coffee partner, Caraya. */
function Mark() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="text-boliviana-forest size-7 shrink-0"
    >
      <g transform="rotate(35 12 12)">
        <ellipse cx="12" cy="12" rx="8" ry="11" fill="currentColor" />
        <path
          d="M12 1.5C7.5 7 16.5 17 12 22.5"
          fill="none"
          strokeWidth="2"
          className="stroke-boliviana-salt"
        />
      </g>
    </svg>
  );
}

export function Header() {
  const t = useTranslations("nav");
  const tCommon = useTranslations("common");
  const pathname = usePathname();

  const links = (className: string) =>
    navItems.map((item) => {
      const href = `/${item}`;
      const isActive = pathname === href;
      return (
        <li key={item}>
          <Link
            href={href}
            aria-current={isActive ? "page" : undefined}
            className={`${ring} ${isActive ? active : idle} ${className}`}
          >
            {t(item)}
          </Link>
        </li>
      );
    });

  return (
    <header className="bg-boliviana-salt text-boliviana-ink border-boliviana-ink/10 sticky top-0 z-40 border-b">
      <Collapsible
        aria-label={tCommon("mainNavigation")}
        render={<nav />}
        className="mx-auto max-w-7xl px-6 sm:px-10"
      >
        <div className="flex h-18 items-center justify-between gap-6">
          <Link
            href="/"
            aria-current={pathname === "/" ? "page" : undefined}
            className={`${ring} rounded-control font-display flex items-center gap-2.5 text-2xl font-bold tracking-tight`}
          >
            <Mark />
            Boliviana
          </Link>

          <div className="hidden items-center gap-6 lg:flex">
            <ul className="flex items-center gap-1 xl:gap-5">
              {links("block rounded-full px-4 py-2 text-sm font-semibold")}
            </ul>
            <LocaleSwitcher />
          </div>

          <CollapsibleTrigger
            className={`${ring} group rounded-control hover:bg-boliviana-ink/5 -mr-2 p-2 lg:hidden`}
          >
            <span className="sr-only">{tCommon("openMenu")}</span>
            <Menu
              aria-hidden="true"
              className="block size-7 group-data-panel-open:hidden"
            />
            <X
              aria-hidden="true"
              className="hidden size-7 group-data-panel-open:block"
            />
          </CollapsibleTrigger>
        </div>

        <CollapsibleContent className="h-[var(--collapsible-panel-height)] max-h-[calc(100dvh-4.5rem)] overflow-y-auto transition-[height] duration-200 ease-out data-[ending-style]:h-0 data-[starting-style]:h-0 motion-reduce:transition-none lg:hidden">
          <ul className="space-y-1 pt-1 pb-4">
            {links(
              "rounded-control font-display block px-4 py-2.5 text-2xl font-semibold",
            )}
          </ul>
          <div className="border-boliviana-ink/10 border-t py-4">
            <LocaleSwitcher />
          </div>
        </CollapsibleContent>
      </Collapsible>
    </header>
  );
}
