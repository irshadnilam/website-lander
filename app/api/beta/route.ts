import { Resend } from "resend";
import { NextRequest, NextResponse } from "next/server";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: NextRequest) {
  try {
    const { email } = await req.json();

    if (!email || typeof email !== "string" || !email.includes("@")) {
      return NextResponse.json({ error: "Invalid email address." }, { status: 400 });
    }

    const normalized = email.trim().toLowerCase();

    await resend.emails.send({
      from: "Microagents <noreply@updates.microagents.io>",
      to: "irshad@microagents.io",
      subject: "[Beta Signup] New access request",
      html: `<p>New beta access request from: <strong>${normalized}</strong></p>`,
    });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Failed to submit. Please try again." }, { status: 500 });
  }
}
