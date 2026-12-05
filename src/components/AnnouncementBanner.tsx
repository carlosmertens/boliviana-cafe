"use client";

import { useState, useSyncExternalStore } from "react";
import { X } from "lucide-react";
import { useFormatter, useLocale, useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { getActiveAnnouncement, isAnnouncementEvent } from "@/lib/announcement";
import { formatEventTime } from "@/lib/events";

const storageKey = "boliviana-announcement-dismissed";

// Distinct from any real dismissed id (or null/"nothing dismissed") — lets us
// tell "haven't checked localStorage yet" apart from "checked, nothing
// dismissed," so the banner stays hidden until we actually know, instead of
// flashing visible for a frame before an already-dismissed banner hides again.
const unknown = Symbol("unknown");

function noopSubscribe() {
  return () => {};
}

function getPersistedDismissedId(): string | null {
  try {
    return window.localStorage.getItem(storageKey);
  } catch {
    return null;
  }
}

function getServerDismissedId(): typeof unknown {
  return unknown;
}

export function AnnouncementBanner() {
  const t = useTranslations("banner");
  const tEvents = useTranslations("events");
  const locale = useLocale() as Locale;
  const format = useFormatter();
  const [sessionDismissedId, setSessionDismissedId] = useState<string | null>(
    null,
  );
  const persistedDismissedId = useSyncExternalStore<
    string | null | typeof unknown
  >(noopSubscribe, getPersistedDismissedId, getServerDismissedId);

  const announcement = getActiveAnnouncement();
  const hydrated = persistedDismissedId !== unknown;
  const dismissedId =
    sessionDismissedId ?? (hydrated ? persistedDismissedId : null);

  if (!hydrated || !announcement || announcement.id === dismissedId)
    return null;

  function handleDismiss() {
    if (!announcement) return;
    setSessionDismissedId(announcement.id);
    try {
      window.localStorage.setItem(storageKey, announcement.id);
    } catch {
      // localStorage unavailable (e.g. private browsing) — dismissal just won't persist.
    }
  }

  const dismissible = announcement.dismissible ?? true;
  const isEvent = isAnnouncementEvent(announcement);
  const label = isEvent
    ? t("eventLabel")
    : announcement.kind === "promotion"
      ? t("promotionLabel")
      : t("infoLabel");
  const dateLine = isEvent
    ? `${format.dateTime(new Date(`${announcement.date}T00:00:00Z`), { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" })} · ${formatEventTime(announcement, tEvents("tbc"))}`
    : announcement.dateLabel?.[locale];
  const detail = isEvent
    ? announcement.title[locale]
    : announcement.message[locale];

  const title = <span className="font-semibold">{detail}</span>;

  return (
    <div className="bg-boliviana-chili text-white">
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-6 py-2.5 sm:px-10">
        <p className="flex flex-1 flex-wrap items-center gap-x-3 gap-y-1 text-sm">
          <span className="bg-boliviana-gold text-boliviana-ink rounded-full px-3 py-0.5 text-xs font-bold">
            {label}
          </span>
          {dateLine && <span className="text-white/90">{dateLine}</span>}
          {isEvent ? (
            <Link
              href="/events"
              className="rounded-control underline underline-offset-4 outline-offset-2 focus-visible:outline-2 focus-visible:outline-white"
            >
              {title}
            </Link>
          ) : (
            title
          )}
        </p>
        {dismissible && (
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={handleDismiss}
            className="-mr-2 shrink-0 text-white hover:bg-white/15 hover:text-white focus-visible:border-white focus-visible:ring-white"
          >
            <span className="sr-only">{t("dismiss")}</span>
            <X aria-hidden="true" className="size-5" />
          </Button>
        )}
      </div>
    </div>
  );
}
