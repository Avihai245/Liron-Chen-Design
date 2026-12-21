import { NextResponse } from "next/server";

// Set in Amplify: LEAD_WEBHOOK_URL (page forms) and WA_WEBHOOK_URL (WhatsApp pop-up).
const LEAD_WEBHOOK = process.env.LEAD_WEBHOOK_URL || "";
const WA_WEBHOOK = process.env.WA_WEBHOOK_URL || "";

const clean = (v: unknown, max = 1000) =>
  typeof v === "string" ? v.trim().slice(0, max) : "";

export async function POST(req: Request) {
  let b: Record<string, unknown>;
  try {
    b = await req.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  const name = clean(b.name, 120);
  const phone = clean(b.phone, 30);
  const email = clean(b.email, 160);
  const viaWa = b.form === "whatsapp";
  if (
    !name ||
    phone.replace(/\D/g, "").length < 9 ||
    (email !== "" && !/^\S+@\S+\.\S+$/.test(email)) ||
    b.consent !== "yes"
  ) {
    return NextResponse.json({ ok: false, error: "invalid" }, { status: 400 });
  }
  const [firstName, ...rest] = name.split(/\s+/);
  const payload = {
    source: "דף נחיתה לירון חן",
    form: viaWa
      ? "וואטסאפ"
      : b.form === "contact-bottom"
        ? "טופס תחתון"
        : "טופס עליון",
    full_name: name,
    first_name: firstName,
    last_name: rest.join(" "),
    phone,
    email,
    project_type: clean(b.projectType, 40),
    project_city: clean(b.city, 80),
    privacy_consent: true,
    submitted_at: new Date().toISOString(),
  };
  const WEBHOOK = viaWa ? WA_WEBHOOK : LEAD_WEBHOOK;
  if (!WEBHOOK) {
    console.error(
      viaWa ? "WA_WEBHOOK_URL is not set" : "LEAD_WEBHOOK_URL is not set",
      payload,
    );
    return NextResponse.json({ ok: false }, { status: 503 });
  }
  try {
    const r = await fetch(WEBHOOK, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!r.ok) return NextResponse.json({ ok: false }, { status: 502 });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 502 });
  }
}
