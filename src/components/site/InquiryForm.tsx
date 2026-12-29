import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import { useState, type FormEvent } from "react";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { actions } from "@/lib/store";
import { cn } from "@/lib/utils";

import { Arrow } from "./kit";

export const INTERESTS = ["WG-Zimmer", "Alltagsbegleitung", "Beratung"] as const;
const CALLBACKS = ["Vormittags", "Nachmittags", "Abends", "Jederzeit"] as const;

const schema = z.object({
  name: z.string().trim().min(2, "Bitte nennen Sie uns Ihren Namen.").max(100),
  phone: z.string().trim().min(5, "Bitte geben Sie eine Telefonnummer an.").max(40),
  email: z
    .string()
    .trim()
    .max(160)
    .refine(
      (v) => v === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v),
      "Bitte prüfen Sie die E-Mail-Adresse.",
    ),
  message: z.string().trim().max(2000, "Bitte kürzen Sie Ihre Nachricht etwas."),
});

type FieldName = "name" | "phone" | "email" | "message";

function Field({
  id,
  label,
  value,
  onChange,
  error,
  type = "text",
  autoComplete,
  required = false,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error: string | undefined;
  type?: string;
  autoComplete?: string;
  required?: boolean;
}) {
  return (
    <div>
      <div className="relative">
        <input
          id={id}
          name={id}
          type={type}
          value={value}
          placeholder=" "
          required={required}
          autoComplete={autoComplete}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          onChange={(e) => onChange(e.target.value)}
          className={cn(
            "peer w-full border-0 border-b bg-transparent px-0 pb-2.5 pt-7 text-lg text-ink outline-hidden transition-[border-color,box-shadow] duration-300 focus:border-primary focus:shadow-[0_1px_0_0_var(--forest)] focus-visible:outline-hidden",
            error ? "border-destructive" : "border-input",
          )}
        />
        <label
          htmlFor={id}
          className="pointer-events-none absolute left-0 top-7 origin-left text-muted-foreground transition-all duration-300 peer-focus:top-0.5 peer-focus:text-[0.72rem] peer-focus:uppercase peer-focus:tracking-[0.2em] peer-focus:text-clay-deep peer-[:not(:placeholder-shown)]:top-0.5 peer-[:not(:placeholder-shown)]:text-[0.72rem] peer-[:not(:placeholder-shown)]:uppercase peer-[:not(:placeholder-shown)]:tracking-[0.2em]"
        >
          {label}
          {required ? " *" : ""}
        </label>
      </div>
      {error ? (
        <p id={`${id}-error`} className="mt-2 text-sm text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}

function Pills<T extends string>({
  legend,
  options,
  value,
  onChange,
}: {
  legend: string;
  options: readonly T[];
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <fieldset>
      <legend className="eyebrow text-clay-deep">{legend}</legend>
      <div role="radiogroup" aria-label={legend} className="mt-4 flex flex-wrap gap-2.5">
        {options.map((option) => (
          <button
            key={option}
            type="button"
            role="radio"
            aria-checked={value === option}
            onClick={() => onChange(option)}
            className={cn(
              "cursor-pointer rounded-full border px-5 py-2.5 text-[0.9rem] transition-colors duration-300",
              value === option
                ? "border-primary bg-primary text-primary-foreground"
                : "border-primary/30 text-primary hover:border-primary",
            )}
          >
            {option}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

export function InquiryForm({ initialInterest }: { initialInterest?: string }) {
  const start = INTERESTS.find((i) => i === initialInterest) ?? "WG-Zimmer";
  const [values, setValues] = useState({ name: "", phone: "", email: "", message: "" });
  const [interest, setInterest] = useState<(typeof INTERESTS)[number]>(start);
  const [callback, setCallback] = useState<(typeof CALLBACKS)[number]>("Vormittags");
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});
  const [sentName, setSentName] = useState<string | null>(null);

  const set = (field: FieldName) => (value: string) => {
    setValues((v) => ({ ...v, [field]: value }));
    setErrors((e) => {
      const next = { ...e };
      delete next[field];
      return next;
    });
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const parsed = schema.safeParse(values);
    if (!parsed.success) {
      const next: Partial<Record<FieldName, string>> = {};
      for (const issue of parsed.error.issues) {
        const field = issue.path[0];
        if (
          (field === "name" || field === "phone" || field === "email" || field === "message") &&
          !next[field]
        ) {
          next[field] = issue.message;
        }
      }
      setErrors(next);
      return;
    }
    actions.addInquiry({ ...parsed.data, interest, callback });
    setSentName(parsed.data.name);
    setValues({ name: "", phone: "", email: "", message: "" });
  };

  return (
    <AnimatePresence mode="wait">
      {sentName !== null ? (
        <motion.div
          key="done"
          role="status"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7 }}
          className="arch border border-gold/60 bg-paper px-8 pb-14 pt-24 text-center"
        >
          <span className="mx-auto grid size-16 place-items-center rounded-full bg-forest text-ivory">
            <Check className="size-7" aria-hidden />
          </span>
          <h2 className="mt-8 text-4xl md:text-5xl">
            Vielen Dank, <em className="font-display italic text-clay">{sentName}</em>.
          </h2>
          <p className="mx-auto mt-6 max-w-md text-muted-foreground">
            Ihre Anfrage ist bei uns angekommen. Wir melden uns persönlich bei Ihnen –
            {callback === "Jederzeit"
              ? " so bald wie möglich."
              : ` am liebsten ${callback.toLowerCase()}, wie gewünscht.`}
          </p>
          <Button
            type="button"
            variant="line"
            size="pill"
            className="mt-10"
            onClick={() => setSentName(null)}
          >
            Weitere Anfrage senden
          </Button>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          noValidate
          onSubmit={submit}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="space-y-10"
          aria-label="Anfrageformular"
        >
          <Pills
            legend="Ich interessiere mich für"
            options={INTERESTS}
            value={interest}
            onChange={setInterest}
          />
          <div className="grid gap-8 sm:grid-cols-2">
            <Field
              id="name"
              label="Ihr Name"
              value={values.name}
              onChange={set("name")}
              error={errors.name}
              autoComplete="name"
              required
            />
            <Field
              id="phone"
              label="Telefon"
              type="tel"
              value={values.phone}
              onChange={set("phone")}
              error={errors.phone}
              autoComplete="tel"
              required
            />
          </div>
          <Field
            id="email"
            label="E-Mail (optional)"
            type="email"
            value={values.email}
            onChange={set("email")}
            error={errors.email}
            autoComplete="email"
          />
          <Pills
            legend="Gewünschte Rückrufzeit"
            options={CALLBACKS}
            value={callback}
            onChange={setCallback}
          />
          <div>
            <label htmlFor="message" className="eyebrow text-clay-deep">
              Ihre Nachricht
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              value={values.message}
              onChange={(e) => set("message")(e.target.value)}
              aria-invalid={errors.message ? true : undefined}
              placeholder="Was dürfen wir für Sie tun?"
              className="mt-4 w-full resize-y border border-input bg-paper p-5 text-lg text-ink outline-hidden transition-colors placeholder:text-muted-foreground/70 focus:border-primary focus-visible:outline-hidden"
            />
            {errors.message ? (
              <p className="mt-2 text-sm text-destructive">{errors.message}</p>
            ) : null}
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <Button type="submit" variant="forest" size="pill">
              Anfrage senden <Arrow />
            </Button>
            <p className="text-sm text-muted-foreground">
              * Pflichtfelder. Wir rufen Sie zuverlässig zurück.
            </p>
          </div>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
