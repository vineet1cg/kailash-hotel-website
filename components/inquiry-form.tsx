"use client";

import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import { CheckCircle2, LoaderCircle, Send } from "lucide-react";
import {
  contactSchema,
  formatZodErrors,
  reservationSchema,
} from "@/lib/validation";
import { restaurant } from "@/data/restaurant";

type InquiryFormProps = {
  kind: "contact" | "reservation";
};

type FormState = "idle" | "submitting" | "success" | "error";

function asString(value: FormDataEntryValue | null) {
  return typeof value === "string" ? value : "";
}

export function InquiryForm({ kind }: InquiryFormProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const noticeRef = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<FormState>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverMessage, setServerMessage] = useState("");
  const [largePary, setLargeParty] = useState(false);
  const minDate = useMemo(() => new Date().toISOString().slice(0, 10), []);

  // Scroll the notice into view whenever it becomes visible (F5)
  useEffect(() => {
    if ((state === "success" || (state === "error" && serverMessage)) && noticeRef.current) {
      noticeRef.current.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }, [state, serverMessage]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("idle");
    setServerMessage("");

    const form = event.currentTarget;
    const formData = new FormData(form);
    const common = {
      type: kind,
      name: asString(formData.get("name")),
      phone: asString(formData.get("phone")),
      email: asString(formData.get("email")),
      message: asString(formData.get("message")),
      website: asString(formData.get("website")),
    };
    const payload =
      kind === "reservation"
        ? {
            ...common,
            type: "reservation" as const,
            date: asString(formData.get("date")),
            time: asString(formData.get("time")),
            guests: asString(formData.get("guests")),
          }
        : {
            ...common,
            type: "contact" as const,
            subject: asString(formData.get("subject")),
          };

    const parsed = (kind === "reservation" ? reservationSchema : contactSchema).safeParse(payload);
    if (!parsed.success) {
      const nextErrors = formatZodErrors(parsed.error);
      setErrors(nextErrors);
      setState("error");
      const firstKey = Object.keys(nextErrors)[0];
      if (firstKey && formRef.current) {
        const invalidEl = formRef.current.elements.namedItem(firstKey);
        if (invalidEl instanceof HTMLElement) {
          invalidEl.focus();
        }
      }
      return;
    }

    setErrors({});
    setState("submitting");

    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const result = (await response.json()) as { message?: string };

      if (!response.ok) {
        throw new Error(result.message ?? "We could not send your request.");
      }

      form.reset();
      setState("success");
      setServerMessage(
        result.message ??
          (kind === "reservation"
            ? "Your request is in. The restaurant will confirm availability by phone."
            : "Thanks — your message has been sent."),
      );
    } catch (error) {
      setState("error");
      setServerMessage(
        error instanceof Error
          ? error.message
          : `Something went wrong. Please call ${restaurant.business.phone.display} directly.`,
      );
    }
  }

  const fieldError = (name: string) =>
    errors[name] ? (
      <span className="field-error" id={`${kind}-${name}-error`} role="alert">
        {errors[name]}
      </span>
    ) : null;

  const errorProps = (name: string) => ({
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": errors[name] ? `${kind}-${name}-error` : undefined,
  });

  return (
    <form ref={formRef} className="inquiry-form" onSubmit={handleSubmit} noValidate>
      <div className="honeypot" aria-hidden="true">
        <label htmlFor={`${kind}-website`}>Website</label>
        <input id={`${kind}-website`} name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="form-grid">
        <div className="field">
          <label htmlFor={`${kind}-name`}>
            Name <span aria-hidden="true">*</span>
          </label>
          <input
            id={`${kind}-name`}
            name="name"
            autoComplete="name"
            required
            {...errorProps("name")}
          />
          {fieldError("name")}
        </div>

        <div className="field">
          <label htmlFor={`${kind}-phone`}>
            Phone <span aria-hidden="true">*</span>
          </label>
          <input
            id={`${kind}-phone`}
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            required
            {...errorProps("phone")}
          />
          {fieldError("phone")}
        </div>

        <div className="field field--full">
          <label htmlFor={`${kind}-email`}>
            Email <span className="field__optional">Optional</span>
          </label>
          <input
            id={`${kind}-email`}
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            {...errorProps("email")}
          />
          {fieldError("email")}
        </div>

        {kind === "reservation" ? (
          <>
            <div className="field">
              <label htmlFor="reservation-date">
                Date <span aria-hidden="true">*</span>
              </label>
              <input
                id="reservation-date"
                name="date"
                type="date"
                min={minDate}
                required
                {...errorProps("date")}
              />
              {fieldError("date")}
            </div>
            <div className="field">
              <label htmlFor="reservation-time">
                Preferred time <span aria-hidden="true">*</span>
              </label>
              <input
                id="reservation-time"
                name="time"
                type="time"
                min="11:30"
                max="23:30"
                required
                {...errorProps("time")}
              />
              <span className="field-hint">
                Lunch 11:30 AM–4:00 PM · Dinner 6:30–11:30 PM
              </span>
              {fieldError("time")}
            </div>
            <div className="field field--full">
              <label htmlFor="reservation-guests">
                Guests <span aria-hidden="true">*</span>
              </label>
              <select
                id="reservation-guests"
                name="guests"
                defaultValue="2"
                {...errorProps("guests")}
                onChange={(e) => setLargeParty(e.target.value === "31")}
              >
                {Array.from({ length: 12 }, (_, index) => index + 1).map((number) => (
                  <option key={number} value={number}>
                    {number} {number === 1 ? "guest" : "guests"}
                  </option>
                ))}
                <option value="20">13–20 guests</option>
                <option value="30">21–30 guests</option>
                <option value="31">More than 30 guests</option>
              </select>
              {largePary && (
                <span className="field-hint field-hint--warn" role="alert">
                  For parties over 30, please call{" "}
                  <a href={`tel:${restaurant.business.phone.e164}`}>
                    {restaurant.business.phone.display}
                  </a>{" "}
                  directly — we&rsquo;ll confirm capacity on the spot.
                </span>
              )}
              {fieldError("guests")}
            </div>
          </>
        ) : (
          <div className="field field--full">
            <label htmlFor="contact-subject">
              Subject <span aria-hidden="true">*</span>
            </label>
            <select id="contact-subject" name="subject" defaultValue="" {...errorProps("subject")}>
              <option value="" disabled>
                Choose a subject
              </option>
              <option value="General question">General question</option>
              <option value="Large group enquiry">Large group enquiry</option>
              <option value="Menu or allergen question">Menu or allergen question</option>
              <option value="Feedback">Feedback</option>
            </select>
            {fieldError("subject")}
          </div>
        )}

        <div className="field field--full">
          <label htmlFor={`${kind}-message`}>
            {kind === "reservation" ? "Anything we should know" : "Message"}{" "}
            <span aria-hidden="true">*</span>
          </label>
          <textarea
            id={`${kind}-message`}
            name="message"
            rows={4}
            required
            placeholder={
              kind === "reservation"
                ? "Occasion, seating preference, or Jain/Swaminarayan request"
                : "Write your question or note"
            }
            {...errorProps("message")}
          />
          {fieldError("message")}
        </div>
      </div>

      <div ref={noticeRef} aria-live="polite" aria-atomic="true">
        {state === "success" ? (
          <div className="form-notice form-notice--success" role="status">
            <CheckCircle2 aria-hidden="true" size={18} strokeWidth={1.6} />
            <span>{serverMessage}</span>
          </div>
        ) : null}
        {state === "error" && serverMessage ? (
          <div className="form-notice form-notice--error" role="alert">
            {serverMessage}
          </div>
        ) : null}
      </div>

      <div className="form-footer">
        <button className="submit-button" type="submit" disabled={state === "submitting" || largePary}>
          {state === "submitting" ? (
            <>
              <LoaderCircle className="spin" aria-hidden="true" size={16} strokeWidth={1.6} />
              Sending…
            </>
          ) : (
            <>
              <Send aria-hidden="true" size={16} strokeWidth={1.6} />
              {kind === "reservation" ? "Request a table" : "Send message"}
            </>
          )}
        </button>
        <p>The restaurant replies by phone during service hours.</p>
      </div>
    </form>
  );
}
