import { logger } from "@/lib/logger.server";

/**
 * Base URL of the FastAPI backend, read per call: on Vercel the `backend`
 * service binding injects BACKEND_URL at runtime only (not at build time).
 * API_URL and localhost remain for running the two apps by hand.
 */
function backendUrl(path: string): URL {
  const base = process.env.BACKEND_URL || process.env.API_URL || "http://127.0.0.1:8000";
  // Keep any path the base carries; resolve `path` relative to it.
  return new URL(path.replace(/^\//, ""), base.endsWith("/") ? base : `${base}/`);
}

/**
 * FastAPI's `detail` is a string for errors we raise (e.g. 429) but a list of
 * objects for validation errors (422); only a string is safe to show.
 */
function textDetail(body: unknown): string | undefined {
  const d = (body as { detail?: unknown } | null)?.detail;
  return typeof d === "string" ? d : undefined;
}

interface InquiryPayload {
  name: string;
  email: string;
  company: string;
  services: string[];
  budget: string;
  timeline: string;
  message: string;
  consent: boolean;
  privacy_version: string;
  website: string;
}

interface SubmitResult {
  ok: boolean;
  error?: string;
}

export async function submitInquiry(
  payload: InquiryPayload,
  clientIp: string,
): Promise<SubmitResult> {
  try {
    const res = await fetch(backendUrl("/api/inquiries"), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Forwarded-For": clientIp,
      },
      body: JSON.stringify(payload),
    });

    if (res.status === 429) {
      const detail = await res.json().catch(() => ({}));
      return {
        ok: false,
        error: textDetail(detail) || "Too many requests. Please try again later.",
      };
    }

    if (!res.ok) {
      const detail = await res.json().catch(() => ({}));
      logger.error("Backend submission failed", { status: res.status, detail });
      return {
        ok: false,
        error: textDetail(detail) || "Something went wrong. Please try again or email us directly.",
      };
    }

    const data = await res.json();
    logger.info("Inquiry submitted", { email: payload.email });
    return data;
  } catch (err) {
    logger.error("Backend connection failed", {
      error: err instanceof Error ? err.message : String(err),
    });
    return {
      ok: false,
      error: "Something went wrong. Please try again or email us directly.",
    };
  }
}
