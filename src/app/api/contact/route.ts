import { NextRequest, NextResponse } from "next/server";
import { validateContactPayload } from "@/lib/contact";

const MAX_BODY_BYTES = 16 * 1024; // 16 KB
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RATE_LIMIT_MAX_REQUESTS = 5;

const ipBuckets = new Map<string, { count: number; resetAt: number }>();

function getClientIp(req: NextRequest): string {
  const netlifyIp = req.headers.get("x-nf-client-connection-ip");
  if (netlifyIp) return netlifyIp.trim();

  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }

  return "unknown";
}

function checkRateLimit(ip: string): { allowed: boolean; retryAfterSec?: number } {
  const now = Date.now();
  const entry = ipBuckets.get(ip);

  if (!entry || now > entry.resetAt) {
    ipBuckets.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return { allowed: true };
  }

  if (entry.count >= RATE_LIMIT_MAX_REQUESTS) {
    const retryAfterSec = Math.max(1, Math.ceil((entry.resetAt - now) / 1000));
    return { allowed: false, retryAfterSec };
  }

  entry.count += 1;
  return { allowed: true };
}

function jsonNoStore(body: unknown, status: number, extraHeaders?: Record<string, string>) {
  return NextResponse.json(body, {
    status,
    headers: {
      "Cache-Control": "no-store",
      ...extraHeaders,
    },
  });
}

export async function POST(req: NextRequest) {
  try {
    const contentType = req.headers.get("content-type") || "";
    if (!contentType.toLowerCase().includes("application/json")) {
      return jsonNoStore(
        { error: "Tipo de contenido no soportado. Se requiere application/json." },
        415
      );
    }

    const contentLengthHeader = req.headers.get("content-length");
    if (contentLengthHeader) {
      const declaredLength = Number(contentLengthHeader);
      if (Number.isFinite(declaredLength) && declaredLength > MAX_BODY_BYTES) {
        return jsonNoStore(
          { error: "La solicitud excede el tamaño máximo permitido (16 KB)." },
          413
        );
      }
    }

    const rawText = await req.text();
    if (new TextEncoder().encode(rawText).length > MAX_BODY_BYTES) {
      return jsonNoStore(
        { error: "La solicitud excede el tamaño máximo permitido (16 KB)." },
        413
      );
    }

    let parsed: unknown;
    try {
      parsed = JSON.parse(rawText);
    } catch {
      return jsonNoStore({ error: "Cuerpo JSON malformado." }, 400);
    }

    const clientIp = getClientIp(req);
    const rateCheck = checkRateLimit(clientIp);
    if (!rateCheck.allowed) {
      return jsonNoStore(
        { error: "Demasiadas solicitudes. Intenta nuevamente en unos minutos." },
        429,
        { "Retry-After": String(rateCheck.retryAfterSec ?? 60) }
      );
    }

    const validation = validateContactPayload(parsed);
    if (validation.isHoneypot) {
      // Silent success for automated spam bots
      return jsonNoStore(
        {
          success: true,
          message: "Mensaje recibido correctamente.",
        },
        200
      );
    }

    if (!validation.valid || !validation.sanitized) {
      return jsonNoStore(
        {
          error: "Hay errores en los campos enviados.",
          errors: validation.errors,
        },
        400
      );
    }

    const { name, email, subject, message } = validation.sanitized;

    // Primary delivery via Resend API when configured in environment
    const resendApiKey = process.env.RESEND_API_KEY;
    const contactToEmail = process.env.CONTACT_TO_EMAIL || "ivasquezrui@gmail.com";

    if (resendApiKey) {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.CONTACT_FROM_EMAIL || "Portafolio <onboarding@resend.dev>",
          to: [contactToEmail],
          reply_to: email,
          subject: `[Portafolio] ${subject}`,
          text: `Nombre: ${name}\nCorreo: ${email}\n\n${message}`,
        }),
        signal: AbortSignal.timeout(5000),
      });

      if (!resendRes.ok) {
        console.info(
          JSON.stringify({
            event: "contact_delivery_error",
            status: resendRes.status,
            timestamp: new Date().toISOString(),
          })
        );
        return jsonNoStore(
          {
            error:
              "El servicio de correo temporalmente no pudo entregar el mensaje. Usa el enlace directo de correo.",
          },
          502
        );
      }

      console.info(
        JSON.stringify({
          event: "contact_delivered",
          provider: "resend",
          timestamp: new Date().toISOString(),
        })
      );

      return jsonNoStore(
        {
          success: true,
          mode: "delivered",
          message: "Mensaje enviado correctamente. Te responderé pronto.",
        },
        200
      );
    }

    // Transparent fallback when email provider credentials are not configured in static/preview env
    const mailtoUrl = `mailto:${contactToEmail}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(`Hola Iván,\n\nSoy ${name} (${email}).\n\n${message}`)}`;

    console.info(
      JSON.stringify({
        event: "contact_validated_fallback",
        timestamp: new Date().toISOString(),
      })
    );

    return jsonNoStore(
      {
        success: true,
        mode: "mailto_fallback",
        message:
          "Tu mensaje fue validado correctamente. Para completar el envío desde este entorno sin servidor SMTP configurado, ábrelo en tu cliente de correo o escríbeme a ivasquezrui@gmail.com.",
        mailtoUrl,
      },
      200
    );
  } catch {
    console.info(
      JSON.stringify({
        event: "contact_internal_error",
        timestamp: new Date().toISOString(),
      })
    );
    return jsonNoStore(
      { error: "Error interno al procesar la solicitud." },
      500
    );
  }
}
