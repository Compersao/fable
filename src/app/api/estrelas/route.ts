import { NextRequest, NextResponse } from "next/server";
import { cityToSlug } from "@/lib/cities";
import { getStore } from "@/lib/db";
import { emailAdapter } from "@/lib/email";
import { allowRequest } from "@/lib/rateLimit";
import { validateSignup } from "@/lib/validation";

export async function POST(req: NextRequest) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "local";

  if (!allowRequest(`estrelas:${ip}`)) {
    return NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_body" }, { status: 400 });
  }

  const result = validateSignup(body as Record<string, unknown>);

  if (!result.ok) {
    if (result.error === "bot_detected") {
      // Honeypot: responde como sucesso, sem gravar nada.
      return NextResponse.json({ ok: true, citySlug: "brasilia-df" }, { status: 201 });
    }
    return NextResponse.json({ ok: false, error: result.error }, { status: 400 });
  }

  const { data } = result;
  const citySlug = cityToSlug(data.cityName, data.cityUf);
  const store = getStore();
  const added = store.addStar(data);

  if (!added.ok) {
    return NextResponse.json(
      { ok: false, error: "duplicate_email", citySlug },
      { status: 409 }
    );
  }

  // R1: stub em console. R2: sequência real de e-mails.
  emailAdapter.sendWelcome(data.email, data.cityName).catch(() => {});

  return NextResponse.json({ ok: true, citySlug }, { status: 201 });
}
