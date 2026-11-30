import { logger } from "@/lib/logger.server";

const API_URL = process.env.API_URL || "http://127.0.0.1:8000";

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
    const res = await fetch(`${API_URL}/api/inquiries`, {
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
        error: detail.detail || "Too many requests. Please try again later.",
      };
    }

    if (!res.ok) {
      const detail = await res.json().catch(() => ({}));
      logger.error("Backend submission failed", { status: res.status, detail });
      return {
        ok: false,
        error: detail.detail || "Something went wrong. Please try again or email us directly.",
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
