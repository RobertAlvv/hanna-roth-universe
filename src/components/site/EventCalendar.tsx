import { useMemo, useState } from "react";
import { useT, e, useLang, type Entry } from "@/i18n";
import type { EventItem } from "@/content/site";
import { cn } from "@/lib/utils";

const MONTHS: Entry[] = [
  e("Januar", "January"),
  e("Februar", "February"),
  e("März", "March"),
  e("April", "April"),
  e("Mai", "May"),
  e("Juni", "June"),
  e("Juli", "July"),
  e("August", "August"),
  e("September", "September"),
  e("Oktober", "October"),
  e("November", "November"),
  e("Dezember", "December"),
];

const WEEKDAYS: Entry[] = [
  e("Mo", "Mon"),
  e("Di", "Tue"),
  e("Mi", "Wed"),
  e("Do", "Thu"),
  e("Fr", "Fri"),
  e("Sa", "Sat"),
  e("So", "Sun"),
];

function parseISO(iso: string) {
  const parts = iso.split("-").map(Number);
  return { y: parts[0] ?? 2026, m: (parts[1] ?? 1) - 1, d: parts[2] ?? 1 };
}

export function EventCalendar({ events }: { events: EventItem[] }) {
  const t = useT();
  const { lang } = useLang();

  const first = events[0] ? parseISO(events[0].iso) : { y: 2026, m: 8, d: 1 };
  const [cursor, setCursor] = useState({ year: first.y, month: first.m });
  const [selected, setSelected] = useState<string | null>(events[0]?.iso ?? null);

  const byDay = useMemo(() => {
    const map = new Map<string, EventItem[]>();
    for (const ev of events) {
      const list = map.get(ev.iso) ?? [];
      list.push(ev);
      map.set(ev.iso, list);
    }
    return map;
  }, [events]);

  const cells = useMemo(() => {
    const firstOfMonth = new Date(Date.UTC(cursor.year, cursor.month, 1));
    const offset = (firstOfMonth.getUTCDay() + 6) % 7; // Monday-first
    const daysInMonth = new Date(Date.UTC(cursor.year, cursor.month + 1, 0)).getUTCDate();
    const out: (number | null)[] = Array.from({ length: offset }, () => null);
    for (let d = 1; d <= daysInMonth; d += 1) out.push(d);
    while (out.length % 7 !== 0) out.push(null);
    return out;
  }, [cursor]);

  const isoFor = (day: number) =>
    `${cursor.year}-${String(cursor.month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

  const shift = (delta: number) => {
    const next = new Date(Date.UTC(cursor.year, cursor.month + delta, 1));
    setCursor({ year: next.getUTCFullYear(), month: next.getUTCMonth() });
  };

  const selectedEvents = selected ? (byDay.get(selected) ?? []) : [];

  return (
    <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
      <div>
        <div className="flex items-center justify-between border-b border-border pb-5">
          <h3 className="font-display text-2xl text-primary sm:text-3xl">
            {t(MONTHS[cursor.month] ?? MONTHS[0]!)} {cursor.year}
          </h3>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => shift(-1)}
              aria-label={t(e("Vorheriger Monat", "Previous month"))}
              className="flex h-11 w-11 items-center justify-center border border-primary/30 text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => shift(1)}
              aria-label={t(e("Nächster Monat", "Next month"))}
              className="flex h-11 w-11 items-center justify-center border border-primary/30 text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              →
            </button>
          </div>
        </div>

        <div
          className="mt-6 grid grid-cols-7 gap-px"
          role="grid"
          aria-label={t(e("Veranstaltungskalender", "Event calendar"))}
        >
          {WEEKDAYS.map((w) => (
            <div
              key={w.en}
              className="label-caps pb-3 text-center text-[0.55rem] text-muted-foreground"
            >
              {t(w)}
            </div>
          ))}
          {cells.map((day, i) => {
            if (day === null) return <div key={`empty-${i}`} className="aspect-square" />;
            const iso = isoFor(day);
            const dayEvents = byDay.get(iso) ?? [];
            const hasEvent = dayEvents.length > 0;
            const isSelected = selected === iso;
            return (
              <button
                key={iso}
                type="button"
                disabled={!hasEvent}
                onClick={() => setSelected(iso)}
                aria-pressed={isSelected}
                className={cn(
                  "relative flex aspect-square flex-col items-center justify-center border border-border/60 text-sm transition-colors",
                  hasEvent
                    ? "cursor-pointer text-primary hover:bg-primary hover:text-primary-foreground"
                    : "text-muted-foreground/60",
                  isSelected && hasEvent ? "bg-primary text-primary-foreground" : "",
                )}
              >
                <span className="font-display text-lg leading-none">{day}</span>
                {hasEvent ? (
                  <span
                    aria-hidden
                    className={cn(
                      "mt-1.5 h-1.5 w-1.5 rounded-full",
                      isSelected ? "bg-primary-foreground" : "bg-accent-foreground/70 bg-primary",
                    )}
                  />
                ) : null}
              </button>
            );
          })}
        </div>
      </div>

      <div className="border-t border-border pt-8 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
        <p className="label-caps text-[0.58rem] text-muted-foreground">
          {t(e("Ausgewählter Termin", "Selected date"))}
        </p>
        {selectedEvents.length === 0 ? (
          <p className="mt-6 text-base leading-relaxed text-foreground/70">
            {t(
              e(
                "Wähle einen markierten Tag im Kalender, um Details zu sehen.",
                "Select a marked day in the calendar to see details.",
              ),
            )}
          </p>
        ) : (
          selectedEvents.map((ev) => (
            <article key={ev.iso + ev.title.en} className="mt-6">
              <p className="font-display text-3xl text-primary">{t(ev.date)}</p>
              <p className="label-caps mt-3 text-[0.58rem] text-muted-foreground">
                {t(ev.kind)} · {ev.city} · {ev.venue}
              </p>
              <h4 className="mt-4 font-display text-2xl text-primary">{t(ev.title)}</h4>
              <p className="mt-4 text-base leading-relaxed text-foreground/80">
                {t(ev.description)}
              </p>
              <a
                href="[TICKET LINK]"
                lang={lang}
                className="label-caps mt-8 inline-flex min-h-11 items-center border border-primary/40 px-6 text-[0.6rem] text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                {t(e("Eintrittskarten und Informationen", "Tickets & info"))}
              </a>
            </article>
          ))
        )}
      </div>
    </div>
  );
}
