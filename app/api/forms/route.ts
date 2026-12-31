
import {
  checkFile,
  checkForm,
  fieldNames,
  FILE_MAX_BYTES,
  fileField,
  TRAP_FIELD,
  type FormKind,
  type FormValues,
} from "../../lib/formRules";

import { formEnvReport, readSetting } from "../../lib/formEnv";
import { contactServices } from "../../lib/servicePages";
import { randomUUID } from "node:crypto";

// ============================================
// CONFIGURATION
// ============================================

const TEST_SENDER = "Tribicx Website <onboarding@resend.dev>";

const EMAIL_API = "https://api.resend.com/emails";

const MAX_BODY = 64 * 1024;
const MAX_BODY_WITH_FILE = FILE_MAX_BYTES + MAX_BODY;

const LIMIT = 5;
const WINDOW = 10 * 60 * 1000;

const recent = new Map<string, number[]>();

const SEND_FAILED =
  "Sorry, your message could not be sent. Please try again later.";

// ============================================
// EMAIL VALIDATION
// ============================================

const isValidEmail = (email: string) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

// ============================================
// LOGGING
// ============================================

function logInfo(message: string, details: object = {}) {
  console.info(`[CONTACT FORM] ${message}`, {
    ...details,
    timestamp: new Date().toISOString(),
  });
}

function logError(message: string, details: object = {}) {
  console.error(`[CONTACT FORM] ${message}`, {
    ...details,
    timestamp: new Date().toISOString(),
  });
}

// ============================================
// RESPONSE HELPER
// ============================================

function fail(
  message: string,
  status: number,
  code: string,
  debugId: string,
) {
  return Response.json(
    {
      ok: false,
      code,
      message,
      debugId,
    },
    { status },
  );
}

// ============================================
// RATE LIMIT
// ============================================

function isOverLimit(visitor: string) {
  const now = Date.now();

  for (const [key, times] of recent) {
    if (
      times.length === 0 ||
      now - times[times.length - 1] > WINDOW
    ) {
      recent.delete(key);
    }
  }

  const times = (recent.get(visitor) ?? []).filter(
    (time) => now - time < WINDOW,
  );

  if (times.length >= LIMIT) {
    return true;
  }

  recent.set(visitor, [...times, now]);

  return false;
}

// ============================================
// FILE TYPE VALIDATION
// ============================================

function isPdfOrWord(name: string, file: Buffer) {
  if (/\.pdf$/i.test(name)) {
    return file.subarray(0, 1024).includes("%PDF-");
  }

  if (/\.docx$/i.test(name)) {
    return (
      file.subarray(0, 4).equals(Buffer.from([0x50, 0x4b, 3, 4])) &&
      file.includes("word/")
    );
  }

  // Legacy DOC
  return file
    .subarray(0, 4)
    .equals(Buffer.from([0xd0, 0xcf, 0x11, 0xe0]));
}

// ============================================
// HTML HELPERS
// ============================================

const escapeHtml = (text: string) =>
  text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const oneLine = (text: string) =>
  text.replace(/[\r\n\t]+/g, " ").trim();

// ============================================
// BUILD EMAIL
// ============================================

function buildEmail(kind: FormKind, values: FormValues) {
  const rows: [string, string][] = [
    ["Name", values.name],
    ["Email", values.email],
    ["Phone", values.phone || "Not given"],
  ];

  if (kind === "contact") {
    rows.push(["Service", values.service]);
  } else if (kind === "career") {
    rows.push(
      ["Team", values.team],
      ["Link", values.link || "Not given"],
    );
  } else {
    const day = new Date(
      `${values.date}T00:00:00Z`,
    ).toLocaleDateString("en-GB", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    });

    rows.push(
      ["Date", day],
      [
        "Time",
        `${values.time} (${values.timezone || "time zone unknown"})`,
      ],
    );
  }

  rows.push(["Message", values.message || "Not given"]);

  if (values.file) {
    rows.push([
      kind === "career" ? "CV" : "File",
      `${values.file} (attached)`,
    ]);
  }

  const title = {
    contact: "New contact message",
    meeting: "New meeting request",
    career: "New CV",
  }[kind];

  const about = {
    contact: values.service,
    meeting: `${values.date} ${values.time}`,
    career: values.team,
  }[kind];

  const cells = rows
    .map(
      ([label, value]) =>
        `<tr>
          <td style="padding:10px 16px 10px 0;color:#555;vertical-align:top;white-space:nowrap">
            ${escapeHtml(label)}
          </td>
          <td style="padding:10px 0;color:#111;white-space:pre-wrap">
            ${escapeHtml(value)}
          </td>
        </tr>`,
    )
    .join("");

  return {
    subject: oneLine(`${title}: ${values.name} (${about})`),

    text:
      `${title}\n\n` +
      rows
        .map(([label, value]) => `${label}: ${value}`)
        .join("\n") +
      `\n\nReply to this email to answer ${values.name}.`,

    html:
      `<div style="font-family:Arial,sans-serif;font-size:16px;line-height:1.5;max-width:600px">` +
      `<h1 style="font-size:22px;color:#0d7a76;margin:0 0 12px">${title}</h1>` +
      `<table style="border-collapse:collapse">${cells}</table>` +
      `<p style="color:#555;margin:20px 0 0">Reply to this email to answer ${escapeHtml(values.name)}.</p>` +
      `</div>`,
  };
}

// ============================================
// POST API
// ============================================

export async function POST(request: Request) {
  const debugId = randomUUID();

  logInfo("NEW FORM REQUEST", { debugId });

  // ==========================================
  // 1. REQUEST SIZE
  // ==========================================

  const length = Number(
    request.headers.get("content-length") ?? 0,
  );

  if (length > MAX_BODY_WITH_FILE) {
    logError("REQUEST TOO LARGE", { debugId, length });

    return fail(
      "Your message or file is too large.",
      413,
      "REQUEST_TOO_LARGE",
      debugId,
    );
  }

  // ==========================================
  // 2. READ FORM DATA
  // ==========================================

  let data: FormData;

  try {
    data = await request.formData();
  } catch (error) {
    logError("FORM DATA PARSING FAILED", {
      debugId,
      error,
    });

    return fail(
      "Could not read your form. Please refresh and try again.",
      400,
      "INVALID_FORM_DATA",
      debugId,
    );
  }

  const read = (field: string) => {
    const value = data.get(field);
    return typeof value === "string" ? value.trim() : "";
  };

  // ==========================================
  // 3. FORM TYPE & SPAM CHECK
  // ==========================================

  const kind = read("form");

  if (
    kind !== "contact" &&
    kind !== "meeting" &&
    kind !== "career"
  ) {
    logError("INVALID FORM TYPE", {
      debugId,
      formType: kind || "missing",
    });

    return fail(
      SEND_FAILED,
      400,
      "INVALID_FORM_TYPE",
      debugId,
    );
  }

  if (read(TRAP_FIELD)) {
    logError("HONEYPOT SPAM DETECTED", { debugId });

    return fail(
      SEND_FAILED,
      400,
      "SPAM_DETECTED",
      debugId,
    );
  }

  if (!fileField[kind] && length > MAX_BODY) {
    return fail(
      "Your message is too long.",
      413,
      "MESSAGE_TOO_LARGE",
      debugId,
    );
  }

  // ==========================================
  // 4. FORM FIELD VALIDATION
  // ==========================================

  const values = Object.fromEntries(
    fieldNames[kind].map((field) => [
      field,
      read(field),
    ]),
  ) as FormValues;

  const yesterday = new Date(
    Date.now() - 24 * 60 * 60 * 1000,
  )
    .toISOString()
    .slice(0, 10);

  const errors = checkForm(kind, values, yesterday);

  if (
    kind === "contact" &&
    !errors.service &&
    !contactServices.includes(values.service)
  ) {
    errors.service = "Please choose a service from the list.";
  }

  if (Object.keys(errors).length > 0) {
    logInfo("FORM VALIDATION FAILED", {
      debugId,
      formType: kind,
      errors,
    });

    return Response.json(
      {
        ok: false,
        code: "VALIDATION_ERROR",
        errors,
        debugId,
      },
      { status: 422 },
    );
  }

  // ==========================================
  // 5. FILE UPLOAD
  // ==========================================

  let attachments:
    | { filename: string; content: string }[]
    | undefined;

  const upload = fileField[kind];

  if (upload) {
    const sent = data.get(upload.name);

    const file =
      sent instanceof File && sent.name
        ? sent
        : null;

    const problem = checkFile(file, upload.required);

    if (problem) {
      errors[upload.name] = problem;
    } else if (file) {
      try {
        const content = Buffer.from(
          await file.arrayBuffer(),
        );

        if (isPdfOrWord(file.name, content)) {
          values.file = file.name
            .replace(/[^\p{L}\p{N} ._()-]/gu, "_")
            .slice(-120);

          attachments = [
            {
              filename: values.file,
              content: content.toString("base64"),
            },
          ];
        } else {
          errors[upload.name] =
            "This file could not be read. Please upload a PDF or Word file.";
        }
      } catch (error) {
        logError("FILE PROCESSING FAILED", {
          debugId,
          error,
        });

        errors[upload.name] =
          "Unable to process this file. Please upload it again.";
      }
    }
  }

  if (Object.keys(errors).length > 0) {
    logInfo("FILE VALIDATION FAILED", {
      debugId,
      errors,
    });

    return Response.json(
      {
        ok: false,
        code: "FILE_VALIDATION_ERROR",
        errors,
        debugId,
      },
      { status: 422 },
    );
  }

  // ==========================================
  // 6. TIMEZONE
  // ==========================================

  const timezone = read("timezone");

  if (/^[\w+/-]{1,60}$/.test(timezone)) {
    values.timezone = timezone;
  }

  // ==========================================
  // 7. ENVIRONMENT VARIABLES
  // ==========================================

  const key = readSetting("RESEND_API_KEY");

  const to = readSetting("CONTACT_TO_EMAIL")
    .split(",")
    .map((address) => address.trim())
    .filter(Boolean);

  const from =
    readSetting("CONTACT_FROM_EMAIL") ||
    TEST_SENDER;

  const fromAddress =
    from.match(/<([^>]+)>/)?.[1] ?? from;

  const configErrors: string[] = [];

  if (!key) {
    configErrors.push("RESEND_API_KEY is missing.");
  } else if (!key.startsWith("re_")) {
    configErrors.push("RESEND_API_KEY format is invalid.");
  }

  if (to.length === 0) {
    configErrors.push("CONTACT_TO_EMAIL is missing.");
  } else if (to.some((email) => !isValidEmail(email))) {
    configErrors.push(
      "CONTACT_TO_EMAIL contains an invalid email address.",
    );
  }

  if (!isValidEmail(fromAddress)) {
    configErrors.push("CONTACT_FROM_EMAIL is invalid.");
  }

  if (configErrors.length > 0) {
    logError("EMAIL CONFIGURATION ERROR", {
      debugId,
      errors: configErrors,
      resendKeyPresent: Boolean(key),
      resendKeyFormatValid: Boolean(key?.startsWith("re_")),
      recipientCount: to.length,
      senderConfigured: Boolean(
        readSetting("CONTACT_FROM_EMAIL"),
      ),
      formEnvReport: formEnvReport().text,
    });

    return fail(
      "The email service is not configured correctly. Please contact the website administrator.",
      503,
      "EMAIL_CONFIGURATION_ERROR",
      debugId,
    );
  }

  logInfo("EMAIL CONFIGURATION CHECK PASSED", {
    debugId,
    formType: kind,
    recipientCount: to.length,
    sender: from,
    attachmentIncluded: Boolean(attachments?.length),
  });

  // ==========================================
  // 8. RATE LIMIT
  // ==========================================

  const visitor =
    request.headers
      .get("x-forwarded-for")
      ?.split(",")[0]
      .trim() || "unknown";

  if (isOverLimit(visitor)) {
    logError("RATE LIMIT EXCEEDED", { debugId });

    return fail(
      "You have sent several messages already. Please try again in a few minutes.",
      429,
      "RATE_LIMIT",
      debugId,
    );
  }

  // ==========================================
  // 9. RESEND EMAIL REQUEST
  // ==========================================

  try {
    logInfo("SENDING EMAIL THROUGH RESEND", {
      debugId,
      formType: kind,
      recipientCount: to.length,
      attachmentIncluded: Boolean(attachments?.length),
    });

    const response = await fetch(EMAIL_API, {
      method: "POST",

      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        from,
        to,
        reply_to: values.email,
        ...buildEmail(kind, values),
        ...(attachments?.length ? { attachments } : {}),
      }),

      signal: AbortSignal.timeout(
        attachments?.length ? 30_000 : 10_000,
      ),
    });

    // ========================================
    // 10. RESEND RESPONSE
    // ========================================

    const responseText = await response.text();

    let resendData: Record<string, unknown> = {};

    try {
      resendData = responseText
        ? JSON.parse(responseText) as Record<string, unknown>
        : {};
    } catch {
      resendData = {
        rawResponse: responseText.slice(0, 1000),
      };
    }

    if (!response.ok) {
      const providerMessage =
        typeof resendData.message === "string"
          ? resendData.message
          : typeof resendData.error === "string"
            ? resendData.error
            : "Unknown Resend API error";

      logError("RESEND API REJECTED EMAIL", {
        debugId,
        status: response.status,
        statusText: response.statusText,
        providerMessage,
        providerResponse: resendData,
        formType: kind,
      });

      let code = "RESEND_ERROR";
      let message = SEND_FAILED;

      if (response.status === 401) {
        code = "RESEND_AUTH_ERROR";
        message =
          "Email service authentication failed. Please contact the administrator.";
      } else if (response.status === 403) {
        code = "RESEND_PERMISSION_ERROR";
        message =
          "Email sending is not authorized. Please contact the administrator.";
      } else if (response.status === 422) {
        code = "RESEND_VALIDATION_ERROR";
        message =
          "The email service rejected the email information. Please contact the administrator.";
      } else if (response.status === 429) {
        code = "RESEND_RATE_LIMIT";
        message =
          "The email service is temporarily busy. Please try again shortly.";
      } else if (response.status >= 500) {
        code = "RESEND_SERVER_ERROR";
        message =
          "The email service is temporarily unavailable. Please try again later.";
      }

      return fail(message, 502, code, debugId);
    }

    // ========================================
    // 11. EMAIL SUCCESS
    // ========================================

    logInfo("EMAIL SENT SUCCESSFULLY", {
      debugId,
      resendEmailId: resendData.id ?? null,
      formType: kind,
    });

    return Response.json({
      ok: true,
      message: "Your message has been sent successfully.",
      debugId,
    });

  } catch (error) {
    let code = "EMAIL_SEND_FAILED";

    let internalMessage =
      "Unknown email sending error.";

    if (error instanceof Error) {
      internalMessage = error.message;

      if (
        error.name === "TimeoutError" ||
        error.name === "AbortError"
      ) {
        code = "EMAIL_TIMEOUT";
      } else if (error instanceof TypeError) {
        code = "EMAIL_NETWORK_ERROR";
      }
    }

    logError("EMAIL SENDING EXCEPTION", {
      debugId,
      code,
      message: internalMessage,
      error,
      formType: kind,
    });

    const message =
      code === "EMAIL_TIMEOUT"
        ? "The email service took too long to respond. Please try again."
        : code === "EMAIL_NETWORK_ERROR"
          ? "Could not connect to the email service. Please try again later."
          : SEND_FAILED;

    return fail(message, 502, code, debugId);
  }
}
