import { useState, type FormEvent } from "react";
import { z } from "zod";
import { useT, e } from "@/i18n";
import { bookingFormats } from "@/content/site";

type Values = {
  name: string;
  email: string;
  org: string;
  city: string;
  date: string;
  format: string;
  message: string;
};

const empty: Values = { name: "", email: "", org: "", city: "", date: "", format: "", message: "" };

type Errors = Partial<Record<keyof Values, string>>;

function schema(t: (entry: { de: string; en: string }) => string) {
  return z.object({
    name: z
      .string()
      .trim()
      .min(2, t(e("Bitte gib deinen Namen an.", "Please enter your name.")))
      .max(100, t(e("Maximal 100 Zeichen.", "Maximum 100 characters."))),
    email: z
      .string()
      .trim()
      .email(
        t(e("Bitte gib eine gültige E-Mail-Adresse ein.", "Please enter a valid email address.")),
      )
      .max(255),
    org: z
      .string()
      .trim()
      .max(120, t(e("Maximal 120 Zeichen.", "Maximum 120 characters."))),
    city: z
      .string()
      .trim()
      .min(2, t(e("Bitte gib den Ort an.", "Please enter the location.")))
      .max(120),
    date: z.string().trim().max(60),
    format: z
      .string()
      .trim()
      .min(1, t(e("Bitte wähle ein Format.", "Please choose a format."))),
    message: z
      .string()
      .trim()
      .min(
        20,
        t(
          e(
            "Bitte beschreibe dein Vorhaben in mindestens 20 Zeichen.",
            "Please describe your idea in at least 20 characters.",
          ),
        ),
      )
      .max(1000, t(e("Maximal 1000 Zeichen.", "Maximum 1000 characters."))),
  });
}

export function BookingForm() {
  const t = useT();
  const [values, setValues] = useState<Values>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState<Values | null>(null);

  const set = (key: keyof Values) => (value: string) => {
    setValues((v) => ({ ...v, [key]: value }));
    setErrors((prev) => (prev[key] ? { ...prev, [key]: undefined } : prev));
  };

  const onSubmit = (ev: FormEvent) => {
    ev.preventDefault();
    const result = schema(t).safeParse(values);
    if (!result.success) {
      const next: Errors = {};
      for (const issue of result.error.issues) {
        const key = issue.path[0] as keyof Values;
        if (!next[key]) next[key] = issue.message;
      }
      setErrors(next);
      return;
    }
    setErrors({});
    setSent(result.data as Values);
  };

  if (sent) {
    return (
      <div className="bg-background p-8 md:p-12" role="status" aria-live="polite">
        <span aria-hidden className="block h-px w-12 bg-primary/40" />
        <h3 className="mt-8 font-display text-[clamp(1.8rem,3.5vw,2.75rem)] leading-tight text-primary">
          {t(e("Danke für deine Anfrage.", "Thank you for your enquiry."))}
        </h3>
        <p className="mt-6 max-w-md text-base leading-relaxed text-foreground/80">
          {t(
            e(
              "Ich habe deine Nachricht erhalten und melde mich innerhalb weniger Tage persönlich zurück.",
              "I have received your message and will reply personally within a few days.",
            ),
          )}
        </p>

        <dl className="mt-10 divide-y divide-border border-y border-border">
          <Summary label={t(e("Name", "Name"))} value={sent.name} />
          <Summary label={t(e("E-Mail", "Email"))} value={sent.email} />
          {sent.org ? (
            <Summary label={t(e("Organisation", "Organisation"))} value={sent.org} />
          ) : null}
          <Summary label={t(e("Ort", "Location"))} value={sent.city} />
          {sent.date ? (
            <Summary label={t(e("Wunschdatum", "Preferred date"))} value={sent.date} />
          ) : null}
          <Summary label={t(e("Format", "Format"))} value={sent.format} />
          <Summary label={t(e("Nachricht", "Message"))} value={sent.message} />
        </dl>

        <button
          type="button"
          onClick={() => {
            setSent(null);
            setValues(empty);
          }}
          className="label-caps mt-10 min-h-11 border border-primary/40 px-7 text-[0.65rem] text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
        >
          {t(e("Weitere Anfrage senden", "Send another enquiry"))}
        </button>

        <p className="mt-6 text-xs leading-relaxed text-muted-foreground">
          {t(
            e(
              "Dies ist eine Demoversion — das Formular versendet keine Daten.",
              "This is a visual mockup — the form does not send any data.",
            ),
          )}
        </p>
      </div>
    );
  }

  return (
    <form
      className="space-y-6 bg-background p-8 md:p-12"
      onSubmit={onSubmit}
      noValidate
      aria-label={t(e("Buchungsanfrage", "Booking enquiry"))}
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <Field
          label={t(e("Name", "Name"))}
          name="name"
          value={values.name}
          onChange={set("name")}
          error={errors.name}
        />
        <Field
          label={t(e("E-Mail", "Email"))}
          name="email"
          type="email"
          value={values.email}
          onChange={set("email")}
          error={errors.email}
        />
        <Field
          label={t(e("Organisation", "Organisation"))}
          name="org"
          value={values.org}
          onChange={set("org")}
          error={errors.org}
        />
        <Field
          label={t(e("Ort", "Location"))}
          name="city"
          value={values.city}
          onChange={set("city")}
          error={errors.city}
        />
        <Field
          label={t(e("Wunschdatum", "Preferred date"))}
          name="date"
          value={values.date}
          onChange={set("date")}
          error={errors.date}
        />
        <div>
          <label htmlFor="format" className="label-caps block text-[0.58rem] text-muted-foreground">
            {t(e("Format", "Format"))}
          </label>
          <select
            id="format"
            name="format"
            value={values.format}
            onChange={(ev) => set("format")(ev.target.value)}
            aria-invalid={Boolean(errors.format)}
            className="mt-2 h-11 w-full border-b border-input bg-transparent text-base text-foreground focus:border-primary focus:outline-none"
          >
            <option value="">{t(e("Bitte wählen", "Please choose"))}</option>
            {bookingFormats.map((f) => (
              <option key={f.en} value={t(f)}>
                {t(f)}
              </option>
            ))}
          </select>
          {errors.format ? <p className="mt-2 text-sm text-destructive">{errors.format}</p> : null}
        </div>
      </div>
      <div>
        <label htmlFor="message" className="label-caps block text-[0.58rem] text-muted-foreground">
          {t(e("Nachricht", "Message"))}
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          maxLength={1000}
          value={values.message}
          onChange={(ev) => set("message")(ev.target.value)}
          aria-invalid={Boolean(errors.message)}
          className="mt-2 w-full resize-none border-b border-input bg-transparent py-2 text-base text-foreground focus:border-primary focus:outline-none"
        />
        <div className="mt-2 flex items-baseline justify-between gap-4">
          {errors.message ? <p className="text-sm text-destructive">{errors.message}</p> : <span />}
          <span className="label-caps text-[0.55rem] text-muted-foreground">
            {values.message.length}/1000
          </span>
        </div>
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
            "Dies ist eine Demoversion — das Formular versendet keine Daten.",
            "This is a visual mockup — the form does not send any data.",
          ),
        )}
      </p>
    </form>
  );
}

function Summary({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid gap-1 py-4 sm:grid-cols-[9rem_1fr] sm:gap-6">
      <dt className="label-caps text-[0.55rem] text-muted-foreground">{label}</dt>
      <dd className="text-base leading-relaxed text-foreground/85">{value}</dd>
    </div>
  );
}

function Field({
  label,
  name,
  value,
  onChange,
  error,
  type = "text",
}: {
  label: string;
  name: string;
  value: string;
  onChange: (value: string) => void;
  error?: string | undefined;
  type?: string | undefined;
}) {
  return (
    <div>
      <label htmlFor={name} className="label-caps block text-[0.58rem] text-muted-foreground">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={(ev) => onChange(ev.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${name}-error` : undefined}
        className="mt-2 h-11 w-full border-b border-input bg-transparent text-base text-foreground focus:border-primary focus:outline-none"
      />
      {error ? (
        <p id={`${name}-error`} className="mt-2 text-sm text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}
