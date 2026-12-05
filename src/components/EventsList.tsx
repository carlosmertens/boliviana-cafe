import { useFormatter, useLocale, useTranslations } from "next-intl";
import type { Locale } from "@/i18n/routing";
import { formatEventTime, upcomingEvents, type CafeEvent } from "@/lib/events";

const wrap = "mx-auto max-w-5xl px-6 sm:px-10";
const ring =
  "rounded-control focus-visible:outline-boliviana-forest outline-offset-4 focus-visible:outline-2";

function Registration({ event }: { event: CafeEvent }) {
  const t = useTranslations("events");
  const locale = useLocale() as Locale;

  if (event.registrationRequired === undefined) return null;
  if (!event.registrationRequired) {
    return <p className="text-sm font-semibold">{t("noRegistrationNeeded")}</p>;
  }
  if (!event.registrationUrl) {
    return <p className="text-sm font-semibold">{t("registrationRequired")}</p>;
  }

  return (
    <a
      href={event.registrationUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`${ring} bg-boliviana-forest text-boliviana-salt inline-block px-5 py-2.5 text-sm font-semibold hover:opacity-90`}
    >
      {t("register")}
      <span className="sr-only">: {event.title[locale]}</span>
    </a>
  );
}

/** One event as a ticket: a date stub, then the details. The next one is gold. */
function EventTicket({ event, next }: { event: CafeEvent; next: boolean }) {
  const t = useTranslations("events");
  const locale = useLocale() as Locale;
  const format = useFormatter();
  const date = new Date(`${event.date}T00:00:00Z`);
  const part = (options: {
    weekday?: "long";
    day?: "numeric";
    month?: "long";
  }) => format.dateTime(date, { ...options, timeZone: "UTC" });

  return (
    <li className="border-boliviana-ink/15 grid overflow-hidden rounded-3xl border bg-white sm:grid-cols-[11rem_1fr]">
      <time
        dateTime={event.date}
        className={`border-boliviana-ink/25 flex items-baseline gap-3 border-b-2 border-dashed px-6 py-4 sm:flex-col sm:items-center sm:justify-center sm:gap-0 sm:border-r-2 sm:border-b-0 ${
          next
            ? "bg-boliviana-gold text-boliviana-ink"
            : "bg-boliviana-forest text-boliviana-salt"
        }`}
      >
        <span className="font-semibold">{part({ weekday: "long" })}</span>
        <span className="font-display text-4xl leading-none font-bold sm:text-7xl">
          {part({ day: "numeric" })}
        </span>
        <span className="font-semibold">{part({ month: "long" })}</span>
      </time>

      <div className="flex flex-col items-start gap-3 p-6 sm:p-8">
        <p className="text-boliviana-chili font-semibold">
          {formatEventTime(event, t("tbc"))}
        </p>
        <h2 className="font-display text-2xl font-bold tracking-tight text-balance sm:text-3xl">
          {event.title[locale]}
        </h2>
        <p className="text-boliviana-ink/80 max-w-xl leading-relaxed">
          {event.description?.[locale] ?? t("tbc")}
        </p>
        {event.learnMoreUrl && (
          <a
            href={event.learnMoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`${ring} text-sm underline underline-offset-4`}
          >
            {event.learnMoreLabel?.[locale] ?? t("seePhotos")}
          </a>
        )}
        <Registration event={event} />
      </div>
    </li>
  );
}

/** Events page: intro, then upcoming events in date order. */
export function EventsList() {
  const t = useTranslations("events");
  const items = upcomingEvents();

  return (
    <main id="main-content" className="flex-1">
      <header className="bg-boliviana-forest text-boliviana-salt">
        <div className={`${wrap} py-14 sm:py-20`}>
          <h1 className="font-display text-5xl leading-[0.98] font-bold tracking-tight text-balance sm:text-7xl">
            {t("title")}
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-balance">{t("intro")}</p>
        </div>
      </header>

      <div className={`${wrap} py-12 sm:py-20`}>
        {items.length === 0 ? (
          <p className="font-display text-2xl font-semibold">{t("empty")}</p>
        ) : (
          <ul className="space-y-6">
            {items.map((event, index) => (
              <EventTicket key={event.id} event={event} next={index === 0} />
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}
