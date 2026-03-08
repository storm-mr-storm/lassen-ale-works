"use client";

import { useActionState } from "react";
import { sendContactForm, type FormState } from "./actions";

const TOPICS = [
  "General Inquiry",
  "Reservations",
  "Private Events",
  "Catering",
  "Feedback",
];

const DESCRIBES = [
  "Local resident",
  "Visiting from out of town",
  "Planning a private event",
  "Regular customer",
  "Group / party",
  "Other",
];

const initialState: FormState = { status: "idle" };

// ── Shared input classes ──────────────────────────────────────────────────────
const labelCls =
  "block text-base text-white leading-relaxed";
const inputCls =
  "w-full bg-transparent border-b border-white/20 py-2 text-base text-white placeholder:text-white/40 focus:outline-none focus:border-white/60 transition-colors";

export default function ContactForm() {
  const [state, formAction, pending] = useActionState(
    sendContactForm,
    initialState
  );

  if (state.status === "success") {
    return (
      <div className="flex flex-col items-start gap-4 py-12">
        <div className="w-12 h-12 rounded-full bg-green-500/20 border border-green-500/40 flex items-center justify-center">
          <svg className="size-6 text-green-400" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="m5 13 4 4L19 7" />
          </svg>
        </div>
        <h3 className="font-display font-bold text-2xl text-white">Message sent!</h3>
        <p className="text-base text-white/70 leading-relaxed">
          Thanks for reaching out — we&apos;ll get back to you soon.
        </p>
      </div>
    );
  }

  return (
    <form action={formAction} className="flex flex-col gap-6">
      {/* Row: First + Last name */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="flex flex-col gap-2">
          <label htmlFor="firstName" className={labelCls}>
            First name <span className="text-white/40">*</span>
          </label>
          <input
            id="firstName"
            name="firstName"
            type="text"
            required
            autoComplete="given-name"
            className={inputCls}
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="lastName" className={labelCls}>
            Last name
          </label>
          <input
            id="lastName"
            name="lastName"
            type="text"
            autoComplete="family-name"
            className={inputCls}
          />
        </div>
      </div>

      {/* Row: Email + Phone */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="flex flex-col gap-2">
          <label htmlFor="email" className={labelCls}>
            Email <span className="text-white/40">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className={inputCls}
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="phone" className={labelCls}>
            Phone number
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            className={inputCls}
          />
        </div>
      </div>

      {/* Topic select */}
      <div className="flex flex-col gap-2">
        <label htmlFor="topic" className={labelCls}>
          Choose a topic
        </label>
        <div className="relative">
          <select
            id="topic"
            name="topic"
            defaultValue=""
            className={`${inputCls} appearance-none pr-8 cursor-pointer`}
          >
            <option value="" disabled className="bg-brand-charcoal">
              Select one...
            </option>
            {TOPICS.map((t) => (
              <option key={t} value={t} className="bg-brand-charcoal">
                {t}
              </option>
            ))}
          </select>
          {/* Chevron */}
          <svg className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 size-4 text-white/50" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="m6 9 6 6 6-6" />
          </svg>
        </div>
      </div>

      {/* Radio: which best describes you */}
      <fieldset className="flex flex-col gap-4 py-2">
        <legend className="text-base text-white leading-relaxed mb-1">
          Which best describes you?
        </legend>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {DESCRIBES.map((option) => (
            <label key={option} className="flex items-center gap-3 cursor-pointer group">
              <input
                type="radio"
                name="describeYou"
                value={option}
                className="sr-only peer"
              />
              <span className="shrink-0 w-[18px] h-[18px] rounded-full border border-white/20 flex items-center justify-center peer-checked:border-brand-orange transition-colors group-hover:border-white/50">
                <span className="w-2.5 h-2.5 rounded-full bg-brand-orange scale-0 peer-checked:scale-100 transition-transform hidden peer-checked:block" />
              </span>
              <span className="text-base text-white leading-relaxed">{option}</span>
            </label>
          ))}
        </div>
      </fieldset>

      {/* Message textarea */}
      <div className="flex flex-col gap-2">
        <label htmlFor="message" className={labelCls}>
          Message <span className="text-white/40">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={6}
          placeholder="Type your message..."
          className="w-full bg-transparent border-b border-white/20 py-2 text-base text-white placeholder:text-white/40 focus:outline-none focus:border-white/60 transition-colors resize-none leading-relaxed"
        />
      </div>

      {/* Checkbox: accept terms */}
      <label className="flex items-start gap-3 cursor-pointer pb-2">
        <input
          type="checkbox"
          name="acceptTerms"
          required
          className="sr-only peer"
        />
        <span className="shrink-0 mt-0.5 w-[18px] h-[18px] rounded border border-white/20 flex items-center justify-center peer-checked:bg-brand-orange peer-checked:border-brand-orange transition-colors">
          <svg className="size-3 text-white opacity-0 peer-checked:opacity-100 hidden peer-checked:block" fill="none" stroke="currentColor" strokeWidth={3} viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="m5 13 4 4L19 7" />
          </svg>
        </span>
        <span className="text-base text-white leading-relaxed">
          I accept the{" "}
          <a href="#" className="underline hover:text-white/70 transition-colors">
            Terms
          </a>
        </span>
      </label>

      {/* Error message */}
      {state.status === "error" && (
        <p className="text-sm text-red-400 -mt-2">{state.message}</p>
      )}

      {/* Submit */}
      <div>
        <button
          type="submit"
          disabled={pending}
          className="bg-brand-orange border border-brand-orange text-white text-base font-medium px-6 py-2 rounded-xl hover:bg-brand-orange/90 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {pending ? "Sending…" : "Submit"}
        </button>
      </div>
    </form>
  );
}
