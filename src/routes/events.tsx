import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useT, e } from "@/i18n";
import { upcomingEvents, pastEvents, bookingFormats, contactPlaceholders } from "@/content/site";
import { Section, PageHeader, Label } from "@/components/site/Primitives";
import { EventCalendar } from "@/components/site/EventCalendar";
import { BookingForm } from "@/components/site/BookingForm";
import { cn } from "@/lib/utils";
import eventReading from "@/assets/event-reading.jpg";


export const Route = createFileRoute("/events")({
  head: () => ({
    meta: [
      { title: "Veranstaltungen & Buchung — Hanna Roth" },
      {
        name: "description",
        content:
          "Kommende Lesungen, Buchpräsentationen und Workshops mit Hanna Roth — sowie Informationen zur Buchung.",
      },
      { property: "og:title", content: "Veranstaltungen & Buchung — Hanna Roth" },
      {
        property: "og:description",
        content: "Lesungen, Gespräche und Schreibworkshops mit Hanna Roth buchen.",
      },
      { property: "og:url", content: "/events" },
    ],
    links: [{ rel: "canonical", href: "/events" }],
  }),
  component: EventsPage,
});

function EventRow({ item }: { item: (typeof upcomingEvents)[number] }) {
  const t = useT();
  return (
    <li className="grid gap-6 border-t border-border py-9 md:grid-cols-[7rem_1fr_auto] md:gap-10">
      <div className="shrink-0">
        <p className="font-display text-4xl leading-none text-primary">{item.day}</p>
        <p className="label-caps mt-2 text-[0.58rem] text-muted-foreground">{t(item.month)}</p>
      </div>
      <div className="min-w-0">
        <p className="label-caps text-[0.58rem] text-muted-foreground">
          {t(item.kind)} · {item.city} · {item.venue}
        </p>
        <h3 className="mt-3 font-display text-2xl text-primary sm:text-3xl">{t(item.title)}</h3>
        <p className="mt-3 max-w-xl text-base leading-relaxed text-foreground/80">
          {t(item.description)}
        </p>
      </div>
      <div className="md:self-center">
        <a
          href="[TICKET LINK]"
          className="label-caps inline-flex min-h-11 items-center border border-primary/40 px-6 text-[0.6rem] text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
        >
          {t(e("Tickets & Infos", "Tickets & info"))}
        </a>
      </div>
    </li>
  );
}

function EventsPage() {
  const t = useT();

  return (
    <>
      <PageHeader
        label={t(e("Kalender", "Calendar"))}
        title={t(e("Veranstaltungen", "Events"))}
        intro={t(
          e(
            "Lesungen, Buchpräsentationen und Workshops — meist in kleinen Räumen, immer mit Zeit für Gespräche danach.",
            "Readings, book launches and workshops — mostly in small rooms, always with time for conversation afterwards.",
          ),
        )}
      />

      <Section className="pb-16">
        <img
          src={eventReading}
          alt={t(e("Lesung bei Kerzenlicht", "Reading by candlelight"))}
          className="h-[40vh] w-full object-cover md:h-[60vh]"
        />
      </Section>

      <Section className="py-8">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <Label>{t(e("Kommende Termine", "Upcoming dates"))}</Label>
          <div className="flex border border-primary/30" role="group" aria-label={t(e("Ansicht", "View"))}>
            {(["list", "calendar"] as const).map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => setView(v)}
                aria-pressed={view === v}
                className={cn(
                  "label-caps min-h-11 px-6 text-[0.6rem] transition-colors",
                  view === v ? "bg-primary text-primary-foreground" : "text-primary hover:bg-primary/10",
                )}
              >
                {v === "list" ? t(e("Liste", "List")) : t(e("Kalender", "Calendar"))}
              </button>
            ))}
          </div>
        </div>

        {view === "list" ? (
          <ul className="mt-10">
            {upcomingEvents.map((item) => (
              <EventRow key={item.title.en} item={item} />
            ))}
          </ul>
        ) : (
          <div className="mt-12">
            <EventCalendar events={upcomingEvents} />
          </div>
        )}
      </Section>


      <Section className="py-16">
        <Label>{t(e("Vergangene Termine", "Past dates"))}</Label>
        <ul className="mt-10 opacity-70">
          {pastEvents.map((item) => (
            <EventRow key={item.title.en} item={item} />
          ))}
        </ul>
      </Section>

      <section className="bg-secondary/40 py-20 md:py-28">
        <Section as="div">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <div>
              <Label>{t(e("Buchung", "Booking"))}</Label>
              <h2 className="mt-8 font-display text-[clamp(2rem,4.5vw,3.5rem)] leading-tight text-primary">
                {t(e("Hanna Roth buchen", "Book Hanna Roth"))}
              </h2>
              <p className="mt-6 max-w-lg text-lg leading-relaxed text-foreground/80">
                {t(
                  e(
                    "Für Lesungen, Gespräche, Interviews und Workshops. Schreib mir kurz, worum es geht — ich melde mich persönlich zurück.",
                    "For readings, conversations, interviews and workshops. Write me a short note about your idea — I will reply personally.",
                  ),
                )}
              </p>
              <ul className="mt-10 space-y-3">
                {bookingFormats.map((f) => (
                  <li key={f.en} className="flex items-baseline gap-3 text-base text-foreground/80">
                    <span aria-hidden className="h-px w-5 bg-primary/40" />
                    {t(f)}
                  </li>
                ))}
              </ul>
              <p className="label-caps mt-10 text-[0.6rem] text-muted-foreground">
                {t(e("Direkt", "Direct"))}: {contactPlaceholders.booking}
              </p>
            </div>

            <form
              className="space-y-6 bg-background p-8 md:p-12"
              onSubmit={(ev) => ev.preventDefault()}
              aria-label={t(e("Buchungsanfrage", "Booking enquiry"))}
            >
              <div className="grid gap-6 sm:grid-cols-2">
                <Field label={t(e("Name", "Name"))} name="name" />
                <Field label={t(e("E-Mail", "Email"))} name="email" type="email" />
                <Field label={t(e("Organisation", "Organisation"))} name="org" />
                <Field label={t(e("Ort", "Location"))} name="city" />
                <Field label={t(e("Wunschdatum", "Preferred date"))} name="date" />
                <div>
                  <label
                    htmlFor="format"
                    className="label-caps block text-[0.58rem] text-muted-foreground"
                  >
                    {t(e("Format", "Format"))}
                  </label>
                  <select
                    id="format"
                    name="format"
                    className="mt-2 h-11 w-full border-b border-input bg-transparent text-base text-foreground focus:border-primary focus:outline-none"
                  >
                    {bookingFormats.map((f) => (
                      <option key={f.en}>{t(f)}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label
                  htmlFor="message"
                  className="label-caps block text-[0.58rem] text-muted-foreground"
                >
                  {t(e("Nachricht", "Message"))}
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  className="mt-2 w-full resize-none border-b border-input bg-transparent py-2 text-base text-foreground focus:border-primary focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="label-caps min-h-11 w-full bg-primary px-8 text-[0.65rem] text-primary-foreground transition-opacity hover:opacity-90"
              >
                {t(e("Anfrage senden", "Send enquiry"))}
              </button>
              <p className="text-xs leading-relaxed text-muted-foreground">
                {t(
                  e(
                    "Dies ist ein visuelles Mockup — das Formular versendet keine Daten.",
                    "This is a visual mockup — the form does not send any data.",
                  ),
                )}
              </p>
            </form>
          </div>
        </Section>
      </section>
    </>
  );
}

function Field({ label, name, type = "text" }: { label: string; name: string; type?: string }) {
  return (
    <div>
      <label htmlFor={name} className="label-caps block text-[0.58rem] text-muted-foreground">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        className="mt-2 h-11 w-full border-b border-input bg-transparent text-base text-foreground focus:border-primary focus:outline-none"
      />
    </div>
  );
}
