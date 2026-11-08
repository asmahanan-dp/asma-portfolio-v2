import { CONTACT } from "../data/portfolioData";

export type AppointmentDraft = {
  purpose: string;
  name: string;
  email: string;
  date: string;
  time: string;
  message: string;
};

export type AppointmentErrors = Partial<Record<keyof AppointmentDraft, string>>;

export const PURPOSES = [
  "Project enquiry",
  "Collaboration",
  "Internship or job",
  "Just saying hello",
  "Other",
] as const;

export const TIMES = ["Morning", "Afternoon", "Evening", "Flexible"] as const;

export const EMPTY_DRAFT: AppointmentDraft = {
  purpose: "",
  name: "",
  email: "",
  date: "",
  time: "",
  message: "",
};

const DRAFT_KEY = "asma-appointment-draft";
const RATE_KEY = "asma-appointment-last";
const RATE_WINDOW = 60_000;

const pad = (value: number) => String(value).padStart(2, "0");

export const todayISO = () => {
  const now = new Date();
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
};

export const validatePurpose = (value: string) =>
  value.trim() ? "" : "Choose a purpose so Asma knows what this is about.";

export const validateName = (value: string) => {
  const trimmed = value.trim();
  if (trimmed.length < 2) return "Please enter your name (at least 2 characters).";
  if (trimmed.length > 80) return "Please keep your name under 80 characters.";
  return "";
};

export const validateEmail = (value: string) => {
  const trimmed = value.trim();
  if (!trimmed) return "Please enter your email address.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed)) {
    return "Please enter a valid email address, for example name@example.com.";
  }
  if (trimmed.length > 160) return "Please use a shorter email address.";
  return "";
};

export const validateDate = (value: string) => {
  if (!value) return "Choose a preferred date.";
  if (value < todayISO()) return "The preferred date cannot be in the past.";
  return "";
};

export const validateTime = (value: string) =>
  value.trim() ? "" : "Choose a preferred time, or select Flexible.";

export const validateMessage = (value: string) =>
  value.length > 500 ? "Please keep the message under 500 characters." : "";

export const validateDraft = (draft: AppointmentDraft): AppointmentErrors => {
  const errors: AppointmentErrors = {};
  const purpose = validatePurpose(draft.purpose);
  if (purpose) errors.purpose = purpose;
  const name = validateName(draft.name);
  if (name) errors.name = name;
  const email = validateEmail(draft.email);
  if (email) errors.email = email;
  const date = validateDate(draft.date);
  if (date) errors.date = date;
  const time = validateTime(draft.time);
  if (time) errors.time = time;
  const message = validateMessage(draft.message);
  if (message) errors.message = message;
  return errors;
};

export const timeZone = () => {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || "Unknown";
  } catch {
    return "Unknown";
  }
};

export const loadDraft = (): AppointmentDraft => {
  try {
    const raw = window.sessionStorage.getItem(DRAFT_KEY);
    if (!raw) return { ...EMPTY_DRAFT };
    const parsed = JSON.parse(raw) as Partial<AppointmentDraft>;
    return { ...EMPTY_DRAFT, ...parsed, message: (parsed.message ?? "").slice(0, 500) };
  } catch {
    return { ...EMPTY_DRAFT };
  }
};

export const saveDraft = (draft: AppointmentDraft) => {
  try {
    window.sessionStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
  } catch {
    /* private browsing can refuse storage */
  }
};

export const clearDraft = () => {
  try {
    window.sessionStorage.removeItem(DRAFT_KEY);
  } catch {
    /* ignore */
  }
};

export const canSubmitNow = () => {
  try {
    const last = Number(window.localStorage.getItem(RATE_KEY) ?? 0);
    return !last || Date.now() - last >= RATE_WINDOW;
  } catch {
    return true;
  }
};

export const markSubmitted = () => {
  try {
    window.localStorage.setItem(RATE_KEY, String(Date.now()));
  } catch {
    /* ignore */
  }
};

export type PreparedRequest = {
  subject: string;
  body: string;
  mailto: string;
};

export const prepareRequest = (draft: AppointmentDraft): PreparedRequest => {
  const subject = `Appointment request — ${draft.purpose} — ${draft.name.trim()}`;
  const body = [
    "Appointment request prepared with ASMA AI",
    "",
    `Purpose: ${draft.purpose}`,
    `Name: ${draft.name.trim()}`,
    `Email: ${draft.email.trim()}`,
    `Preferred date: ${draft.date}`,
    `Preferred time: ${draft.time}`,
    `Visitor time zone: ${timeZone()}`,
    "",
    "Message:",
    draft.message.trim() || "—",
    "",
    `Prepared: ${new Date().toISOString()}`,
    "",
    "This request is not a confirmed booking. Asma replies personally.",
  ].join("\n");

  return {
    subject,
    body,
    mailto: `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
  };
};

export type SubmitResult =
  | { status: "prepared"; request: PreparedRequest }
  | { status: "sent" }
  | { status: "confirmed" };

/**
 * 2xx means sent. "confirmed" is returned only when a real booking endpoint
 * explicitly says so; a generic 200 can never produce it.
 */
export async function submitAppointment(draft: AppointmentDraft): Promise<SubmitResult> {
  const endpoint = import.meta.env.PUBLIC_APPOINTMENT_ENDPOINT?.trim();
  if (!endpoint) {
    return { status: "prepared", request: prepareRequest(draft) };
  }

  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      ...draft,
      name: draft.name.trim(),
      email: draft.email.trim(),
      message: draft.message.trim(),
      timeZone: timeZone(),
      source: "portfolio/asma-ai",
      createdAt: new Date().toISOString(),
    }),
  });

  if (!response.ok) {
    throw new Error(`Appointment endpoint returned ${response.status}`);
  }

  let confirmed = false;
  try {
    const payload = (await response.json()) as { status?: unknown };
    confirmed = payload.status === "confirmed";
  } catch {
    /* A malformed body is a normal successful send, never a confirmation. */
  }

  return confirmed ? { status: "confirmed" } : { status: "sent" };
}
