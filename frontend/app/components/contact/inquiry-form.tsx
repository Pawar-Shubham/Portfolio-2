import { useEffect, useRef, useState } from "react";
import { useFetcher } from "react-router";
import { services, budgets, timelines } from "@/data/options";

/** Field order on the page, used to find the first field with an error. */
const FIELD_ORDER = ["name", "email", "services", "budget", "timeline", "message", "consent"] as const;

/** Bring an error into view (below the fixed header) and move focus to it. */
function reveal(el: HTMLElement | null) {
  if (!el) return;
  const reduced =
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    document.documentElement.dataset.motion === "reduce";
  const header = document.querySelector<HTMLElement>(".site-header")?.offsetHeight ?? 0;
  // Scroll the window ourselves: a smooth element.scrollIntoView() doesn't run
  // in every Chromium build, while window.scrollTo() does.
  const top = el.getBoundingClientRect().top + window.scrollY - header - 32;
  window.scrollTo({ top: Math.max(0, top), behavior: reduced ? "instant" : "smooth" });
  el.focus({ preventScroll: true });
}

interface FieldErrors {
  name?: string;
  email?: string;
  services?: string;
  budget?: string;
  timeline?: string;
  message?: string;
  consent?: string;
}

export function InquiryForm() {
  const fetcher = useFetcher();
  const [errors, setErrors] = useState<FieldErrors>({});
  const [selectedServices, setSelectedServices] = useState<string[]>([]);

  const isSubmitting = fetcher.state === "submitting";
  const result = fetcher.data as
    | { ok: boolean; error?: string }
    | undefined;
  const alertRef = useRef<HTMLDivElement>(null);

  // A server error renders at the top of the form, usually far above the
  // submit button; take the visitor to it. Each response is a new object, so
  // the same error twice still scrolls.
  useEffect(() => {
    if (result?.error) reveal(alertRef.current);
  }, [result]);

  function validate(form: FormData): FieldErrors {
    const e: FieldErrors = {};
    const name = (form.get("name") as string)?.trim();
    const email = (form.get("email") as string)?.trim();
    const budget = form.get("budget") as string;
    const timeline = form.get("timeline") as string;
    const message = (form.get("message") as string)?.trim();
    const consent = form.get("consent");

    if (!name || name.length < 2 || name.length > 120)
      e.name = "Name is required (2–120 characters).";
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      e.email = "Valid email is required.";
    if (selectedServices.length === 0)
      e.services = "Select at least one service.";
    if (!budget) e.budget = "Please select a budget range.";
    if (!timeline) e.timeline = "Please select a timeline.";
    if (!message || message.length < 20)
      e.message = "Message must be at least 20 characters.";
    if (!consent) e.consent = "You must consent to the privacy policy.";

    return e;
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    const form = new FormData(e.currentTarget);
    selectedServices.forEach((s) => form.append("services", s));

    const fieldErrors = validate(form);
    if (Object.keys(fieldErrors).length > 0) {
      e.preventDefault();
      setErrors(fieldErrors);
      const first = FIELD_ORDER.find((k) => fieldErrors[k]);
      const id = first === "services" ? `service-${services[0]}` : first;
      reveal(id ? document.getElementById(id) : null);
      return;
    }

    setErrors({});
  }

  function toggleService(service: string) {
    setSelectedServices((prev) =>
      prev.includes(service)
        ? prev.filter((s) => s !== service)
        : prev.length < 4
          ? [...prev, service]
          : prev,
    );
  }

  if (result?.ok) {
    return (
      <div className="form-success" role="status">
        <p className="code">
          <span className="k">200</span> <span className="c">// OK</span>
        </p>
        <h3 className="h h-md">Message sent.</h3>
        <p>Thanks for reaching out. I&apos;ll get back to you within 48 hours.</p>
      </div>
    );
  }

  return (
    <fetcher.Form
      className="form animate-in animate-delay-2"
      method="post"
      onSubmit={handleSubmit}
      noValidate
    >
      {result?.error && (
        <div className="form-alert" role="alert" ref={alertRef} tabIndex={-1}>
          {result.error}
        </div>
      )}

      <div className="form-group">
        <label htmlFor="name" className="form-label">
          Name *
        </label>
        <input
          type="text"
          id="name"
          name="name"
          required
          minLength={2}
          maxLength={120}
          className={`form-input${errors.name ? " error" : ""}`}
          placeholder="Your name"
        />
        {errors.name && <p className="form-error">{errors.name}</p>}
      </div>

      <div className="form-group">
        <label htmlFor="email" className="form-label">
          Email *
        </label>
        <input
          type="email"
          id="email"
          name="email"
          required
          className={`form-input${errors.email ? " error" : ""}`}
          placeholder="you@company.com"
        />
        {errors.email && <p className="form-error">{errors.email}</p>}
      </div>

      <div className="form-group">
        <label htmlFor="company" className="form-label">
          Company
        </label>
        <input
          type="text"
          id="company"
          name="company"
          maxLength={200}
          className="form-input"
          placeholder="Your company (optional)"
        />
      </div>

      <div className="form-group">
        <span className="form-label">Services *</span>
        <div className="chip-group">
          {services.map((service) => (
            <div key={service} className="chip">
              <input
                type="checkbox"
                id={`service-${service}`}
                checked={selectedServices.includes(service)}
                onChange={() => toggleService(service)}
              />
              <label htmlFor={`service-${service}`}>{service}</label>
            </div>
          ))}
        </div>
        {errors.services && (
          <p className="form-error">{errors.services}</p>
        )}
        {selectedServices.map((s) => (
          <input key={s} type="hidden" name="services" value={s} />
        ))}
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="budget" className="form-label">
            Budget *
          </label>
          <select
            id="budget"
            name="budget"
            required
            className={`form-select${errors.budget ? " error" : ""}`}
            defaultValue=""
          >
            <option value="" disabled>
              Select budget
            </option>
            {budgets.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
          {errors.budget && (
            <p className="form-error">{errors.budget}</p>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="timeline" className="form-label">
            Timeline *
          </label>
          <select
            id="timeline"
            name="timeline"
            required
            className={`form-select${errors.timeline ? " error" : ""}`}
            defaultValue=""
          >
            <option value="" disabled>
              Select timeline
            </option>
            {timelines.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
          {errors.timeline && (
            <p className="form-error">{errors.timeline}</p>
          )}
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="message" className="form-label">
          Message *
        </label>
        <textarea
          id="message"
          name="message"
          required
          minLength={20}
          maxLength={5000}
          className={`form-textarea${errors.message ? " error" : ""}`}
          placeholder="Tell me about your project..."
        />
        {errors.message && (
          <p className="form-error">{errors.message}</p>
        )}
      </div>

      <div className="consent-group">
        <input
          type="checkbox"
          id="consent"
          name="consent"
          value="true"
          required
        />
        <label htmlFor="consent">
          I agree to the{" "}
          <a href="/privacy" target="_blank" rel="noopener noreferrer">
            privacy policy
          </a>{" "}
          and consent to the processing of my personal data. *
        </label>
      </div>
      {errors.consent && (
        <p className="form-error">
          {errors.consent}
        </p>
      )}

      <input type="hidden" name="privacy_version" value="2026-10" />

      <div className="sr-only" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          type="text"
          id="website"
          name="website"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div>
        <button type="submit" className="btn btn-solid" disabled={isSubmitting}>
          <span className="roll">{isSubmitting ? "Sending..." : "Send message"}</span>
        </button>
      </div>
    </fetcher.Form>
  );
}
