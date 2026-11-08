import { useEffect, useRef, useState } from "react";
import {
  EMPTY_DRAFT,
  PURPOSES,
  TIMES,
  canSubmitNow,
  clearDraft,
  loadDraft,
  markSubmitted,
  prepareRequest,
  saveDraft,
  submitAppointment,
  todayISO,
  validateDate,
  validateDraft,
  validateEmail,
  validateMessage,
  validateName,
  validatePurpose,
  validateTime,
} from "../../lib/appointment";
import type { AppointmentDraft, AppointmentErrors, PreparedRequest } from "../../lib/appointment";
import { CONTACT_LINKS } from "../../lib/assistant/knowledge";

type StepKey = keyof AppointmentDraft | "review";
const STEPS: StepKey[] = ["purpose", "name", "email", "date", "time", "message", "review"];

type Status = "idle" | "working" | "prepared" | "sent" | "confirmed" | "failed";

const STEP_QUESTIONS: Record<StepKey, string> = {
  purpose: "What is this request about?",
  name: "What is your name?",
  email: "Where should Asma reply?",
  date: "Which date would you prefer?",
  time: "Which part of the day suits you?",
  message: "Anything Asma should know?",
  review: "Review your request",
};

const pad = (value: number) => String(value).padStart(2, "0");

export default function AppointmentFlow({
  onBackToChat,
  onStateChange,
}: {
  onBackToChat: () => void;
  onStateChange: (state: "listening" | "thinking" | "speaking" | "idle" | "error") => void;
}) {
  const [draft, setDraft] = useState<AppointmentDraft>(() => loadDraft());
  const [stepIndex, setStepIndex] = useState(0);
  const [errors, setErrors] = useState<AppointmentErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [request, setRequest] = useState<PreparedRequest | null>(null);
  const [notice, setNotice] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [company, setCompany] = useState("");
  const [copied, setCopied] = useState("");
  const flowRef = useRef<HTMLDivElement>(null);

  const step = STEPS[stepIndex] ?? "purpose";
  const progress = Math.min(stepIndex + 1, STEPS.length);

  useEffect(() => {
    saveDraft(draft);
  }, [draft]);

  useEffect(() => {
    const flow = flowRef.current;
    if (!flow) return;
    const focusable = flow.querySelector<HTMLElement>(
      "input:not([tabindex='-1']), textarea, button, a[href]",
    );
    focusable?.focus({ preventScroll: true });
  }, [stepIndex, status]);

  const setField = (field: keyof AppointmentDraft, value: string) => {
    setDraft((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setErrorMessage("");
    if (status !== "idle") setStatus("idle");
  };

  const validateStep = (key: StepKey) => {
    switch (key) {
      case "purpose":
        return validatePurpose(draft.purpose);
      case "name":
        return validateName(draft.name);
      case "email":
        return validateEmail(draft.email);
      case "date":
        return validateDate(draft.date);
      case "time":
        return validateTime(draft.time);
      case "message":
        return validateMessage(draft.message);
      default:
        return "";
    }
  };

  const next = () => {
    if (step === "review") return;
    const error = validateStep(step);
    if (error) {
      setErrors((current) => ({ ...current, [step]: error }));
      onStateChange("error");
      window.setTimeout(() => onStateChange("listening"), 700);
      return;
    }
    setStepIndex((index) => Math.min(index + 1, STEPS.length - 1));
    onStateChange("listening");
  };

  const back = () => {
    setStepIndex((index) => Math.max(0, index - 1));
    setErrorMessage("");
    onStateChange("listening");
  };

  const edit = (field: StepKey) => {
    const index = STEPS.indexOf(field);
    if (index >= 0) setStepIndex(index);
  };

  const reset = () => {
    clearDraft();
    setDraft({ ...EMPTY_DRAFT });
    setStepIndex(0);
    setErrors({});
    setStatus("idle");
    setRequest(null);
    setNotice("");
    setErrorMessage("");
    setCopied("");
    onStateChange("listening");
  };

  const copyRequest = async () => {
    if (!request) return;
    try {
      await navigator.clipboard.writeText(
        `To: ${CONTACT_LINKS[1]?.value ?? ""}\nSubject: ${request.subject}\n\n${request.body}`,
      );
      setCopied("Copied.");
    } catch {
      const area = document.createElement("textarea");
      area.value = request.body;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      let ok = false;
      try {
        ok = document.execCommand("copy");
      } catch {
        /* execCommand can be unavailable; the fallback note still guides a manual copy */
      }
      document.body.removeChild(area);
      setCopied(ok ? "Copied." : "Copy failed — select the request text below.");
    }
  };

  const submit = async () => {
    if (company.trim()) {
      setStatus("failed");
      setErrorMessage("This request could not be prepared. Please try again.");
      return;
    }

    const allErrors = validateDraft(draft);
    if (Object.keys(allErrors).length > 0) {
      setErrors(allErrors);
      const first = STEPS.findIndex((key) => key !== "review" && allErrors[key as keyof AppointmentDraft]);
      if (first >= 0) setStepIndex(first);
      setErrorMessage("Please check the highlighted fields.");
      return;
    }

    if (!canSubmitNow()) {
      setStatus("failed");
      setErrorMessage("Please wait a minute before preparing another request.");
      return;
    }

    onStateChange("thinking");
    setStatus("working");
    setErrorMessage("");
    setNotice("");

    try {
      const result = await submitAppointment(draft);
      markSubmitted();
      if (result.status === "prepared") {
        setRequest(result.request);
        setStatus("prepared");
        setNotice("Request prepared — not sent. Open your email and send it so Asma receives it.");
        onStateChange("speaking");
      } else {
        setStatus(result.status);
        setNotice(
          result.status === "confirmed"
            ? "Confirmed by Asma's booking system."
            : "Request sent. Asma replies personally.",
        );
        onStateChange("speaking");
      }
      clearDraft();
    } catch (error) {
      console.warn("[ASMA AI] Appointment request failed.", error);
      markSubmitted();
      setRequest(prepareRequest(draft));
      setStatus("prepared");
      setErrorMessage(
        "The request could not be delivered automatically. Your email draft is ready as a fallback.",
      );
      setNotice("Request prepared — not sent until you send the email.");
      onStateChange("error");
    }
  };

  const statusLabel =
    status === "prepared"
      ? "Request prepared"
      : status === "sent"
        ? "Request sent"
        : status === "confirmed"
          ? "Confirmed"
          : status === "working"
            ? "Preparing request…"
            : "";

  return (
    <div className="appointment" ref={flowRef}>
      <div className="appointment-top">
        <p className="appointment-progress">
          APPOINTMENT / {pad(progress)} OF {pad(STEPS.length)}
        </p>
        <button type="button" className="appointment-chat" onClick={onBackToChat}>
          BACK TO CHAT
        </button>
      </div>

      <h3 className="appointment-question">{STEP_QUESTIONS[step]}</h3>

      {status === "prepared" || status === "sent" || status === "confirmed" ? (
        <div className="appointment-result" aria-live="polite">
          <p className={`appointment-status is-${status}`}>{statusLabel}</p>
          <p>{notice}</p>
          {request ? (
            <div className="appointment-actions">
              <a className="pf-btn pf-btn-primary" href={request.mailto}>
                OPEN EMAIL <span aria-hidden="true">↗</span>
              </a>
              <button type="button" className="pf-btn" onClick={copyRequest}>
                COPY REQUEST
              </button>
            </div>
          ) : null}
          {copied ? <p className="appointment-copy-note">{copied}</p> : null}
          {errorMessage ? (
            <p className="appointment-error" role="alert">
              {errorMessage}
            </p>
          ) : null}
          {request && copied.includes("select") ? (
            <pre className="appointment-manual">{request.body}</pre>
          ) : null}
          <p className="appointment-hint">
            Asma replies personally. This is a request, not a confirmed booking.
          </p>
          <div className="appointment-contact">
            <p>Prefer to reach out directly?</p>
            <ul>
              {CONTACT_LINKS.slice(0, 4).map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target={link.external ? "_blank" : undefined}
                    rel={link.external ? "noopener noreferrer" : undefined}
                  >
                    {link.label}
                    {link.placeholder ? " (placeholder)" : ""} <span aria-hidden="true">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <button type="button" className="appointment-reset" onClick={reset}>
            START A NEW REQUEST
          </button>
        </div>
      ) : (
        <>
          {step === "purpose" ? (
            <div className="appointment-chips">
              {PURPOSES.map((purpose) => (
                <button
                  key={purpose}
                  type="button"
                  className={draft.purpose === purpose ? "is-selected" : ""}
                  aria-pressed={draft.purpose === purpose}
                  onClick={() => setField("purpose", purpose)}
                >
                  {purpose}
                </button>
              ))}
            </div>
          ) : null}

          {step === "name" ? (
            <label className="appointment-field">
              <span>Your name</span>
              <input
                type="text"
                value={draft.name}
                maxLength={80}
                autoComplete="name"
                onChange={(event) => setField("name", event.target.value)}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "appointment-name-error" : undefined}
              />
            </label>
          ) : null}

          {step === "email" ? (
            <label className="appointment-field">
              <span>Email address</span>
              <input
                type="email"
                value={draft.email}
                maxLength={160}
                autoComplete="email"
                inputMode="email"
                onChange={(event) => setField("email", event.target.value)}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "appointment-email-error" : undefined}
              />
            </label>
          ) : null}

          {step === "date" ? (
            <label className="appointment-field">
              <span>Preferred date</span>
              <input
                type="date"
                value={draft.date}
                min={todayISO()}
                onChange={(event) => setField("date", event.target.value)}
                aria-invalid={Boolean(errors.date)}
                aria-describedby={errors.date ? "appointment-date-error" : undefined}
              />
            </label>
          ) : null}

          {step === "time" ? (
            <div className="appointment-chips">
              {TIMES.map((time) => (
                <button
                  key={time}
                  type="button"
                  className={draft.time === time ? "is-selected" : ""}
                  aria-pressed={draft.time === time}
                  onClick={() => setField("time", time)}
                >
                  {time}
                </button>
              ))}
            </div>
          ) : null}

          {step === "message" ? (
            <label className="appointment-field">
              <span>Optional message</span>
              <textarea
                value={draft.message}
                maxLength={500}
                rows={4}
                onChange={(event) => setField("message", event.target.value)}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? "appointment-message-error" : undefined}
              />
              <small>{draft.message.length} / 500</small>
            </label>
          ) : null}

          {step === "review" ? (
            <dl className="appointment-review">
              {(
                [
                  ["purpose", "Purpose", draft.purpose],
                  ["name", "Name", draft.name],
                  ["email", "Email", draft.email],
                  ["date", "Date", draft.date],
                  ["time", "Time", draft.time],
                  ["message", "Message", draft.message || "—"],
                ] as const
              ).map(([field, label, value]) => (
                <div key={field}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                  <button type="button" onClick={() => edit(field)} aria-label={`Edit ${label}`}>
                    EDIT
                  </button>
                </div>
              ))}
            </dl>
          ) : null}

          {errors[step as keyof AppointmentDraft] ? (
            <p
              className="appointment-error"
              id={`appointment-${String(step)}-error`}
              role="alert"
            >
              {errors[step as keyof AppointmentDraft]}
            </p>
          ) : null}

          {errorMessage ? (
            <p className="appointment-error" role="alert">
              {errorMessage}
            </p>
          ) : null}

          <div className="appointment-nav">
            {stepIndex > 0 ? (
              <button type="button" className="appointment-back" onClick={back}>
                ← BACK
              </button>
            ) : (
              <span />
            )}
            {step === "review" ? (
              <button
                type="button"
                className="pf-btn pf-btn-primary"
                onClick={() => void submit()}
                disabled={status === "working"}
              >
                {status === "working" ? "PREPARING…" : "SUBMIT REQUEST"}
              </button>
            ) : (
              <button type="button" className="pf-btn" onClick={next}>
                CONTINUE <span aria-hidden="true">→</span>
              </button>
            )}
          </div>

          <p className="appointment-hint">
            Your time zone ({Intl.DateTimeFormat().resolvedOptions().timeZone || "unknown"}) is
            included because Asma&apos;s availability is not defined here.
          </p>
        </>
      )}

      <div className="appointment-honeypot" aria-hidden="true">
        <label>
          Company
          <input
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={company}
            onChange={(event) => setCompany(event.target.value)}
          />
        </label>
      </div>
    </div>
  );
}
