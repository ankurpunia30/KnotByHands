import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: NextRequest) {
  const { name, email, phone, subject, message } = await req.json();
  if (!name || !email || !message) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: { user: process.env.NODEMAILER_USER, pass: process.env.NODEMAILER_PASS },
    });

    await transporter.sendMail({
      from: `"KnotsByHand Contact" <${process.env.NODEMAILER_USER}>`,
      to: process.env.OWNER_EMAIL,
      replyTo: email,
      subject: `[Contact] ${subject || "New message"} — ${name}`,
      html: `
        <div style="font-family:sans-serif;max-width:560px;margin:0 auto">
          <h2 style="color:#c17b4a">New Contact Form Message</h2>
          <table style="width:100%;border-collapse:collapse;font-size:14px">
            <tr><td style="padding:8px 0;color:#888;width:100px">Name</td><td style="padding:8px 0;font-weight:600">${name}</td></tr>
            <tr><td style="padding:8px 0;color:#888">Email</td><td style="padding:8px 0"><a href="mailto:${email}">${email}</a></td></tr>
            ${phone ? `<tr><td style="padding:8px 0;color:#888">Phone</td><td style="padding:8px 0">${phone}</td></tr>` : ""}
            ${subject ? `<tr><td style="padding:8px 0;color:#888">Subject</td><td style="padding:8px 0">${subject}</td></tr>` : ""}
          </table>
          <div style="margin-top:16px;padding:16px;background:#fdf8f3;border-radius:8px;border:1px solid #e8d5c4">
            <p style="margin:0;font-size:14px;white-space:pre-wrap">${message}</p>
          </div>
        </div>
      `,
    });
  } catch (err) {
    console.error("Contact email error:", err);
    // Don't fail the user if email is not configured in dev
  }

  return NextResponse.json({ ok: true });
}
