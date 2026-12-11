"use client";

import { useState } from "react";

import { SubmitButton } from "@/components/button";

/** Footer newsletter field. Posts to /api/newsletter. */
export function Newsletter() {
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">(
    "idle",
  );
  const [error, setError] = useState("");

  if (status === "done") {
    return (
      <p className="t-ui text-lavender" role="status">
        You are on the list. Thank you.
      </p>
    );
  }

  return (
    <form
      noValidate
      className="flex w-full flex-col gap-3"
      onSubmit={async (e) => {
        e.preventDefault();
        if (status === "sending") return;
        const form = e.currentTarget;
        const data = Object.fromEntries(new FormData(form));
        const email = String(data.email ?? "").trim();

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          setStatus("error");
          setError("Enter a valid email address.");

          return;
        }
        setStatus("sending");
        setError("");
        try {
          const res = await fetch("/api/newsletter", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data),
          });

          if (!res.ok) throw new Error();
          setStatus("done");
        } catch {
          setStatus("error");
          setError("Something went wrong. Please try again in a moment.");
        }
      }}
    >
      <div className="flex w-full flex-col gap-3 sm:flex-row sm:items-center">
        <label className="sr-only" htmlFor="newsletter-email">
          Email address
        </label>
        <input
          required
          aria-describedby={error ? "newsletter-error" : undefined}
          aria-invalid={status === "error" || undefined}
          autoComplete="email"
          className="h-12 w-full rounded-full border border-line bg-card px-5 text-[15px] text-fg placeholder:text-faint focus:border-lavender focus:outline-none sm:w-[300px]"
          id="newsletter-email"
          inputMode="email"
          name="email"
          placeholder="Email address"
          type="email"
        />
        <input
          aria-hidden
          autoComplete="off"
          className="hidden"
          name="company"
          tabIndex={-1}
        />
        <SubmitButton
          className="self-start sm:self-auto"
          loading={status === "sending"}
          variant="secondary"
        >
          Subscribe
        </SubmitButton>
      </div>
      {error && (
        <p className="text-[13px] text-rose" id="newsletter-error" role="alert">
          {error}
        </p>
      )}
    </form>
  );
}
