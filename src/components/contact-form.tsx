"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { cn } from "cn";
import { useMessages } from "@/content/i18n";

const fieldClass =
  "bg-surface-container-low text-on-surface text-body-md placeholder:text-on-surface-variant/60 hover:border-outline-variant focus:bg-surface-container-lowest focus:ring-primary-container/20 focus:border-primary-container w-full rounded-xl border border-outline-variant/50 px-4 py-3 outline-none transition focus:ring-4 data-[touched=true]:invalid:border-[var(--brand-red)]";

const labelClass = "text-label-md text-on-surface mb-1.5 block font-medium";

function RequiredMark() {
  return (
    <span aria-hidden className="ml-0.5 text-[var(--brand-red)]">
      *
    </span>
  );
}

export function ContactForm() {
  const t = useMessages();
  const f = t.contactForm;
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    form
      .querySelectorAll<HTMLElement>("input, select, textarea")
      .forEach((el) => el.setAttribute("data-touched", "true"));
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    setSending(true);
    window.setTimeout(() => {
      setSending(false);
      setSubmitted(true);
    }, 700);
  }

  if (submitted) {
    return (
      <div className="card-glow bg-surface-container-lowest flex flex-col items-start rounded-3xl p-8 ring-1 ring-outline-variant/40 md:p-10 dark:ring-white/10">
        <div className="bg-primary-container mb-5 flex h-12 w-12 items-center justify-center rounded-full text-white">
          <CheckCircle2 className="size-6" strokeWidth={1.5} />
        </div>
        <h3 className="text-headline-md text-on-surface">{f.successTitle}</h3>
        <p className="text-body-md text-on-surface-variant mt-3 max-w-md leading-relaxed">
          {f.successBody}
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="text-label-md text-primary-container dark:text-primary mt-6 font-semibold underline-offset-4 transition-colors hover:underline"
        >
          {f.sendAnother}
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="card-glow bg-surface-container-lowest rounded-3xl p-7 ring-1 ring-outline-variant/40 md:p-10 dark:ring-white/10"
      noValidate
    >
      <div className="mb-8">
        <h2 className="text-headline-md text-on-surface">{f.title}</h2>
        <p className="text-body-md text-on-surface-variant mt-2 leading-relaxed">
          {f.intro}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelClass}>
            {f.name}
            <RequiredMark />
          </label>
          <input
            id="name"
            name="name"
            required
            autoComplete="name"
            placeholder={f.namePlaceholder}
            className={fieldClass}
          />
        </div>
        <div>
          <label htmlFor="email" className={labelClass}>
            {f.email}
            <RequiredMark />
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder={f.emailPlaceholder}
            className={fieldClass}
          />
        </div>
        <div>
          <label htmlFor="company" className={labelClass}>
            {f.company}
          </label>
          <input
            id="company"
            name="company"
            autoComplete="organization"
            placeholder={f.companyPlaceholder}
            className={fieldClass}
          />
        </div>
        <div>
          <label htmlFor="role" className={labelClass}>
            {f.role}
          </label>
          <input
            id="role"
            name="role"
            placeholder={f.rolePlaceholder}
            className={fieldClass}
          />
        </div>
        <div>
          <label htmlFor="projectType" className={labelClass}>
            {f.projectType}
            <RequiredMark />
          </label>
          <select
            id="projectType"
            name="projectType"
            required
            defaultValue=""
            className={cn(fieldClass, "appearance-none")}
          >
            <option value="" disabled>
              {f.selectOne}
            </option>
            {f.projectTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="budget" className={labelClass}>
            {f.budget}
          </label>
          <select
            id="budget"
            name="budget"
            defaultValue=""
            className={cn(fieldClass, "appearance-none")}
          >
            <option value="" disabled>
              {f.selectBudget}
            </option>
            {f.budgets.map((budget) => (
              <option key={budget} value={budget}>
                {budget}
              </option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="timeline" className={labelClass}>
            {f.timeline}
          </label>
          <select
            id="timeline"
            name="timeline"
            defaultValue=""
            className={cn(fieldClass, "appearance-none")}
          >
            <option value="" disabled>
              {f.selectTimeline}
            </option>
            {f.timelines.map((timeline) => (
              <option key={timeline} value={timeline}>
                {timeline}
              </option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="message" className={labelClass}>
            {f.message}
            <RequiredMark />
          </label>
          <textarea
            id="message"
            name="message"
            required
            rows={5}
            placeholder={f.messagePlaceholder}
            className={cn(fieldClass, "resize-y min-h-[140px]")}
          />
          <p className="text-caption text-on-surface-variant mt-2">{f.tip}</p>
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-caption text-on-surface-variant max-w-sm leading-relaxed">
          {f.privacy}
        </p>
        <button
          type="submit"
          disabled={sending}
          className="bg-primary-container text-label-md hover:bg-primary inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full px-8 text-white shadow-md shadow-primary-container/20 transition-all active:scale-[0.98] disabled:opacity-60"
        >
          {sending ? f.sending : f.submit}
          {!sending && <Send className="size-4" strokeWidth={1.75} />}
        </button>
      </div>
    </form>
  );
}
