"use client";

import { FormEvent, useState } from "react";

type FormStatus = "idle" | "submitting" | "success" | "error";

export function LeadCapture() {
  const [status, setStatus] = useState<FormStatus>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    const email = String(form.get("email") ?? "").trim();

    setStatus("submitting");
    try {
      const response = await fetch("/site/notify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          eventType: "subscriber.added",
          surfaceToCeo: false,
          subscriber: { name, email },
        }),
      });

      if (!response.ok) throw new Error("Unable to subscribe");
      setStatus("success");
      event.currentTarget.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <form className="lead-form" onSubmit={handleSubmit}>
      <label>
        <span>First name</span>
        <input name="name" type="text" autoComplete="given-name" required placeholder="Your first name" />
      </label>
      <label>
        <span>Email address</span>
        <input name="email" type="email" autoComplete="email" required placeholder="you@example.com" />
      </label>
      <button className="button button-light" type="submit" disabled={status === "submitting"}>
        {status === "submitting" ? "Saving your spot…" : "Send me the Answer Map"}
      </button>
      <p className={`form-message ${status}`} aria-live="polite">
        {status === "success" && "You’re on the list. The Answer Map link will be shared as soon as it’s ready."}
        {status === "error" && "Something didn’t save. Please try again in a moment."}
      </p>
      <p className="fine-print">No spam, no pressure—just one useful starting point.</p>
    </form>
  );
}
