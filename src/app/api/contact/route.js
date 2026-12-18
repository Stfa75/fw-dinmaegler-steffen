import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const body = await request.json();
    const name = String(body?.name ?? "").trim();
    const email = String(body?.email ?? "").trim();
    const subject = String(body?.subject ?? "").trim();
    const message = String(body?.message ?? "").trim();
    const newsletter = Boolean(body?.newsletter);

    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: "Udfyld venligst navn, email, emne og besked." },
        { status: 400 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.CONTACT_TO_EMAIL || "4000@dinmaegler.dk";

    if (!apiKey) {
      return NextResponse.json(
        { error: "Manglende RESEND_API_KEY på serveren." },
        { status: 500 }
      );
    }

    const resendRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "Din Mægler <onboarding@resend.dev>",
        to: [toEmail],
        reply_to: email,
        subject: `Kontaktformular: ${subject}`,
        text: [
          `Navn: ${name}`,
          `Email: ${email}`,
          `Nyhedsbrev: ${newsletter ? "Ja" : "Nej"}`,
          "",
          message,
        ].join("\n"),
      }),
    });

    if (!resendRes.ok) {
      const errData = await resendRes.json().catch(() => null);
      return NextResponse.json(
        { error: errData?.message || "Mail-udbyderen afviste afsendelsen." },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Kunne ikke behandle forespørgslen." },
      { status: 500 }
    );
  }
}