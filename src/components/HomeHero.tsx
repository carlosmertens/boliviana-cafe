import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { gallerySections } from "@/lib/gallery";
import { isOpenNow } from "@/lib/hours";

// A half-moon with a crimped rim: the outline of a salteña, in 0..1 units.
// The frame has the photo's own proportions (896×1366), so nothing is cropped.
const frame = 896 / 1366;

function saltenaPath(bumps = 24) {
  const ry = 0.465 * frame; // a round dome that opens above the salteña
  const cy = ry + 0.035;
  const point = (step: number, grow = 1) => {
    const angle = Math.PI * (1 - step / bumps);
    const x = 0.5 + 0.465 * grow * Math.cos(angle);
    const y = cy - ry * grow * Math.sin(angle);
    return `${x.toFixed(4)},${y.toFixed(4)}`;
  };
  let path = `M0.035,0.95 Q0.035,1 0.14,1 L0.86,1 Q0.965,1 0.965,0.95 L${point(bumps)}`;
  for (let i = bumps - 1; i >= 0; i--) {
    path += ` Q${point(i + 0.5, 1.07)} ${point(i)}`;
  }
  return `${path} Z`;
}

const ring =
  "rounded-control focus-visible:outline-boliviana-gold outline-offset-4 focus-visible:outline-2";

export function HomeHero() {
  const t = useTranslations("hero");
  const tHome = useTranslations("home");
  const tNav = useTranslations("nav");
  const tHours = useTranslations("hours");
  const open = isOpenNow();
  const locale = useLocale() as Locale;
  const photo = gallerySections
    .flatMap((section) => section.photos)
    .find((p) => p.id === "die-seele-2");

  return (
    <section className="bg-boliviana-forest text-boliviana-salt">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-14 sm:px-10 lg:grid-cols-[1.05fr_1fr] lg:py-20">
        <div>
          <p className="text-boliviana-gold font-semibold">
            {tHome("eyebrow")}
          </p>
          <h1 className="font-display mt-4 text-5xl leading-[0.98] font-bold tracking-tight text-balance sm:text-7xl">
            {t("tagline")}
          </h1>
          <p className="mt-6 text-xl text-balance">{t("subtitle")}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/menu"
              className={`${ring} bg-boliviana-gold text-boliviana-ink px-6 py-3.5 font-semibold hover:bg-white`}
            >
              {tHome("menuCta")}
            </Link>
            <Link
              href="/events"
              className={`${ring} border-boliviana-salt/50 border px-6 py-3.5 font-semibold hover:bg-white/10`}
            >
              {tNav("events")}
            </Link>
          </div>
          <p className="text-boliviana-salt/80 mt-8 flex items-center gap-2 text-sm">
            <span
              aria-hidden="true"
              className={`size-2.5 rounded-full ${open ? "bg-boliviana-gold" : "border-boliviana-salt/60 border"}`}
            />
            {open ? tHours("openNow") : tHours("closedNow")}
          </p>
        </div>

        {photo && (
          <div className="relative mx-auto aspect-[896/1366] w-full max-w-sm">
            <svg aria-hidden="true" className="absolute size-0">
              <clipPath id="saltena" clipPathUnits="objectBoundingBox">
                <path d={saltenaPath()} />
              </clipPath>
            </svg>
            {/* The golden crust behind, slightly offset from the photo. */}
            <div
              aria-hidden="true"
              className="bg-boliviana-gold absolute inset-0 translate-x-3 -translate-y-3 [clip-path:url(#saltena)]"
            />
            <Image
              src={photo.src}
              alt={photo.alt[locale]}
              fill
              sizes="(min-width: 640px) 384px, 100vw"
              loading="eager"
              fetchPriority="high"
              className="object-cover [clip-path:url(#saltena)]"
            />
          </div>
        )}
      </div>
    </section>
  );
}
