"use client";

import { useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import clsx from "clsx";

import { Button, SubmitButton } from "@/components/button";

export const TOPICS = [
  "Design",
  "Software",
  "Events",
  "Booking",
  "Something else",
] as const;
export const TYPES = ["Project", "Retainer", "Advisory", "Other"] as const;

// TODO: confirm ranges with the studio. These are first-pass options.
const BUDGETS = [
  "Under $10k",
  "$10k to $25k",
  "$25k to $50k",
  "$50k and up",
  "Not sure yet",
];
const TIMELINES = [
  "As soon as possible",
  "Within 1 to 3 months",
  "In 3 to 6 months",
  "Flexible",
];

const input =
  "w-full rounded-[7px] border border-line-2 bg-obsidian px-[15px] text-[15px] text-fg placeholder:text-faint transition-colors focus:border-lavender focus:outline-none focus:ring-1 focus:ring-lavender aria-[invalid=true]:border-rose";

const chip =
  "inline-flex h-9 cursor-pointer select-none items-center rounded-[18px] border px-4 text-[13px] font-medium leading-[15px] transition-colors duration-200 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-lavender";
const chipOff =
  "border-line-2 bg-card text-muted hover:border-[#3a3e4a] hover:text-fg";
const chipOn = "border-cta bg-cta text-cta-ink";

function Label({
  htmlFor,
  children,
  id,
}: {
  htmlFor?: string;
  children: React.ReactNode;
  id?: string;
}) {
  return (
    <label
      className="text-[14px] font-medium leading-[18px] text-fg"
      htmlFor={htmlFor}
      id={id}
    >
      {children}
    </label>
  );
}

function FieldError({ id, children }: { id: string; children?: string }) {
  if (!children) return null;

  return (
    <p className="text-[13px] leading-[16px] text-rose" id={id}>
      {children}
    </p>
  );
}

function Select({
  id,
  name,
  options,
  label,
}: {
  id: string;
  name: string;
  options: string[];
  label: string;
}) {
  return (
    <div className="flex flex-col gap-[10px]">
      <Label htmlFor={id}>{label}</Label>
      <div className="relative">
        <select
          className={clsx(input, "h-12 appearance-none pr-10")}
          defaultValue=""
          id={id}
          name={name}
        >
          <option value="">Select</option>
          {options.map((o) => (
            <option key={o} className="bg-card text-fg" value={o}>
              {o}
            </option>
          ))}
        </select>
        <span
          aria-hidden
          className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[14px] text-muted"
        >
          ⌄
        </span>
      </div>
    </div>
  );
}

type Status = "idle" | "sending" | "sent" | "error";
type Errors = Partial<Record<"name" | "email" | "message", string>>;

function match<T extends string>(list: readonly T[], value: string | null) {
  return list.find((t) => t.toLowerCase() === value?.toLowerCase());
}

/**
 * "Start a project" form card and its success state.
 * `?topic=design` preselects a topic and `?type=retainer` preselects a type of work.
 */
export function ContactForm({ className }: { className?: string }) {
  const params = useSearchParams();
  const [topic, setTopic] = useState<string>(
    match(TOPICS, params.get("topic")) ?? "",
  );
  const [types, setTypes] = useState<string[]>(() => {
    const t = match(TYPES, params.get("type"));

    return t ? [t] : [];
  });
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const sending = useRef(false);
  const heading = useRef<HTMLHeadingElement>(null);

  if (status === "sent") {
    return (
      <div
        aria-live="polite"
        className={clsx(
          "flex flex-col rounded-2xl border border-line-2 bg-card p-6 md:p-[29px]",
          className,
        )}
      >
        <p className="t-label text-lavender">Contact / Sent</p>
        <h2
          ref={heading}
          className="mt-6 text-[44px] font-semibold leading-[48px] tracking-[-1.5px] focus:outline-none md:text-[49px] md:leading-[54px]"
          tabIndex={-1}
        >
          Got it.
        </h2>
        <p className="mt-2 text-[17px] leading-[26px] text-muted md:text-[19px] md:leading-[28px]">
          Thanks for reaching out. We&apos;ll read your project details and get
          back to you.
        </p>
        <Button
          arrow
          className="mt-5 w-[170px]"
          href="/work"
          variant="secondary"
        >
          Back to work
        </Button>
      </div>
    );
  }

  function validate(data: Record<string, FormDataEntryValue>): Errors {
    const e: Errors = {};

    if (!String(data.name ?? "").trim()) e.name = "Please add your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(data.email ?? "").trim()))
      e.email = "Please add a valid email address.";
    if (!String(data.message ?? "").trim())
      e.message = "Please tell us a little about it.";

    return e;
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending.current) return;
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    const found = validate(data);

    setErrors(found);
    if (Object.keys(found).length) {
      const first = Object.keys(found)[0];

      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();

      return;
    }

    sending.current = true;
    setStatus("sending");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, topic, types }),
      });

      if (!res.ok) throw new Error(String(res.status));
      setStatus("sent");
      requestAnimationFrame(() => heading.current?.focus());
    } catch {
      setStatus("error");
    } finally {
      sending.current = false;
    }
  }

  const err = (k: keyof Errors) =>
    errors[k] ? { "aria-invalid": true, "aria-describedby": `${k}-error` } : {};

  return (
    <form
      noValidate
      className={clsx(
        "flex flex-col rounded-2xl border border-line-2 bg-card p-5 md:p-[29px]",
        className,
      )}
      onSubmit={onSubmit}
    >
      <p className="t-label text-lavender">Project details</p>

      <div className="mt-6 grid gap-5 md:grid-cols-2 md:gap-[17px]">
        <div className="flex flex-col gap-[10px]">
          <Label htmlFor="name">Name</Label>
          <input
            required
            autoComplete="name"
            className={clsx(input, "h-[50px]")}
            id="name"
            name="name"
            placeholder="Your name"
            {...err("name")}
          />
          <FieldError id="name-error">{errors.name}</FieldError>
        </div>
        <div className="flex flex-col gap-[10px]">
          <Label htmlFor="email">Email</Label>
          <input
            required
            autoComplete="email"
            className={clsx(input, "h-[50px]")}
            id="email"
            inputMode="email"
            name="email"
            placeholder="you@company.com"
            type="email"
            {...err("email")}
          />
          <FieldError id="email-error">{errors.email}</FieldError>
        </div>
      </div>

      <fieldset className="mt-6">
        <legend className="text-[14px] font-medium leading-[18px] text-fg">
          What is this about?
        </legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {TOPICS.map((t) => (
            <label key={t} className="relative">
              <input
                checked={topic === t}
                className="peer sr-only"
                name="topic-choice"
                type="radio"
                value={t}
                onChange={() => setTopic(t)}
                onClick={() => topic === t && setTopic("")}
              />
              <span className={clsx(chip, topic === t ? chipOn : chipOff)}>
                {t}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="mt-6">
        <legend className="text-[14px] font-medium leading-[18px] text-fg">
          Type of work
        </legend>
        <p className="mt-1 text-[12px] leading-[15px] text-muted">
          Select all that apply
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {TYPES.map((t) => {
            const on = types.includes(t);

            return (
              <label key={t} className="relative">
                <input
                  checked={on}
                  className="peer sr-only"
                  type="checkbox"
                  value={t}
                  onChange={() =>
                    setTypes((cur) =>
                      on ? cur.filter((x) => x !== t) : [...cur, t],
                    )
                  }
                />
                <span className={clsx(chip, on ? chipOn : chipOff)}>{t}</span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="mt-6 flex flex-col gap-[10px]">
        <Label htmlFor="message">What are you working on?</Label>
        <textarea
          required
          className={clsx(input, "h-[136px] resize-y py-3")}
          id="message"
          name="message"
          placeholder="A few sentences is plenty."
          {...err("message")}
        />
        <FieldError id="message-error">{errors.message}</FieldError>
      </div>

      <div className="mt-6 grid gap-5 md:grid-cols-2 md:gap-[17px]">
        <Select
          id="budget"
          label="Budget range (optional)"
          name="budget"
          options={BUDGETS}
        />
        <Select
          id="timeline"
          label="Timeline (optional)"
          name="timeline"
          options={TIMELINES}
        />
      </div>

      {/* Honeypot */}
      <input
        aria-hidden
        autoComplete="off"
        className="hidden"
        name="company"
        tabIndex={-1}
      />

      <div className="mt-8 flex flex-col items-start gap-3">
        <SubmitButton
          arrow
          className="min-w-[186px]"
          loading={status === "sending"}
        >
          {status === "sending" ? "Sending" : "Send inquiry"}
        </SubmitButton>
        {status === "error" && (
          <p className="text-[14px] leading-[20px] text-rose" role="alert">
            Something went wrong and your message was not sent. Please try again
            in a moment.
          </p>
        )}
        <p className="text-[12px] leading-[16px] text-faint">
          We&apos;ll use your details to respond to your inquiry.
        </p>
      </div>
    </form>
  );
}
