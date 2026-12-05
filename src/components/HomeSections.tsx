import Image from "next/image";
import { useFormatter, useLocale, useTranslations } from "next-intl";
import { OpeningHoursList } from "@/components/OpeningHoursAccordion";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { partnerBrands, type PartnerBrand } from "@/lib/brands";
import { formatEventTime, upcomingEvents } from "@/lib/events";
import { gallerySections } from "@/lib/gallery";
import { siteConfig } from "@/lib/site";

const ring =
  "rounded-control focus-visible:outline-boliviana-forest outline-offset-4 focus-visible:outline-2";
const heading =
  "font-display text-3xl font-bold tracking-tight text-balance sm:text-5xl";

// One photo per brand, from the curated gallery so alt texts come with it.
export const brandLook: Record<
  PartnerBrand["id"],
  { photo: string; tone: string }
> = {
  carayaCoffee: { photo: "caraya-1", tone: "bg-boliviana-forest" },
  dieSeeleBoliviens: { photo: "die-seele-1", tone: "bg-boliviana-chili" },
  miskisimi: { photo: "miskisimi-7", tone: "bg-boliviana-plum" },
};

function Brands() {
  const t = useTranslations("home");
  const tBrand = useTranslations("about.brands");
  const locale = useLocale() as Locale;
  const photos = gallerySections.flatMap((section) => section.photos);

  return (
    <section className="mx-auto max-w-7xl px-6 py-16 sm:px-10 sm:py-24">
      <h2 className={heading}>{t("threeTitle")}</h2>
      <ul className="mt-10 grid gap-6 md:grid-cols-3">
        {partnerBrands.map(({ id }) => {
          const photo = photos.find((p) => p.id === brandLook[id].photo);
          return (
            <li
              key={id}
              className={`flex flex-col overflow-hidden rounded-3xl text-white ${brandLook[id].tone}`}
            >
              {photo && (
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Image
                    src={photo.src}
                    alt={photo.alt[locale]}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    // miskisimi-7 has Instagram's carousel arrows baked in; zoom past them.
                    className={`object-cover ${id === "miskisimi" ? "scale-125" : ""}`}
                  />
                </div>
              )}
              <div className="flex flex-1 flex-col gap-2 p-6">
                <p className="font-semibold text-white/90">
                  {tBrand(`${id}.chapterLabel`)}
                </p>
                <h3 className="font-display text-2xl font-bold">
                  {tBrand(`${id}.name`)}
                </h3>
                <p className="text-white/85">{tBrand(`${id}.blurb`)}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/** Hidden when nothing is coming up. */
function ComingUp() {
  const t = useTranslations("home");
  const tEvents = useTranslations("events");
  const locale = useLocale() as Locale;
  const format = useFormatter();
  const events = upcomingEvents().slice(0, 3);
  if (events.length === 0) return null;

  return (
    <section className="mx-auto max-w-7xl px-6 pb-16 sm:px-10 sm:pb-24">
      <h2 className={heading}>{t("eventsTitle")}</h2>
      <ul className="divide-boliviana-ink/15 border-boliviana-ink/15 mt-8 divide-y border-y">
        {events.map((event) => (
          <li
            key={event.id}
            className="grid gap-1 py-5 sm:grid-cols-[14rem_1fr] sm:gap-6"
          >
            <p className="text-boliviana-chili font-semibold">
              {format.dateTime(new Date(`${event.date}T00:00:00Z`), {
                weekday: "short",
                day: "numeric",
                month: "long",
                timeZone: "UTC",
              })}
              {" · "}
              {formatEventTime(event, tEvents("tbc"))}
            </p>
            <h3 className="font-display text-xl font-semibold">
              {event.title[locale]}
            </h3>
          </li>
        ))}
      </ul>
      <Link
        href="/events"
        className={`${ring} text-boliviana-chili mt-5 inline-block font-semibold underline underline-offset-4`}
      >
        {t("allEvents")}
      </Link>
    </section>
  );
}

function Visit() {
  const tHome = useTranslations("home");
  const tContact = useTranslations("contact");
  const tHours = useTranslations("hours");

  return (
    <section className="bg-boliviana-gold">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 sm:px-10 sm:py-24 md:grid-cols-2">
        <div>
          <h2 className={heading}>{tHome("visitTitle")}</h2>
          <p className="mt-4 max-w-md text-lg">{tContact("intro")}</p>
          <h3 className="mt-8 font-semibold">{tHours("title")}</h3>
          <OpeningHoursList className="mt-2 space-y-1" />
          <a
            href={siteConfig.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-control bg-boliviana-ink text-boliviana-salt hover:bg-boliviana-forest focus-visible:outline-boliviana-ink mt-8 inline-block px-6 py-3.5 font-semibold outline-offset-4 focus-visible:outline-2"
          >
            {tHome("directions")}
          </a>
        </div>
        {/* die-seele-3 cropped above the guests' heads: the sign, no people. */}
        <Image
          src="/images/home/storefront.jpg"
          alt={tHome("storefrontAlt")}
          width={904}
          height={725}
          sizes="(min-width: 768px) 50vw, 100vw"
          className="h-auto w-full self-center rounded-3xl"
        />
      </div>
    </section>
  );
}

export function HomeSections() {
  return (
    <>
      <Brands />
      <ComingUp />
      <Visit />
    </>
  );
}
