"use server";

import nodemailer from "nodemailer";

export type FormState = {
  status: "idle" | "success" | "error";
  message?: string;
};

/**
 * Server action — sends the contact form to mattstormmedia@gmail.com.
 *
 * Required environment variables in .env.local:
 *   GMAIL_USER=mattstormmedia@gmail.com
 *   GMAIL_APP_PASSWORD=xxxx xxxx xxxx xxxx   ← Gmail App Password (not your login password)
 *
 * To create an App Password:
 *   1. Enable 2-Step Verification on your Google account
 *   2. Go to myaccount.google.com → Security → App Passwords
 *   3. Generate a password for "Mail / Other"
 */
export async function sendContactForm(
  _prev: FormState,
  formData: FormData
): Promise<FormState> {
  const firstName = (formData.get("firstName") as string)?.trim();
  const lastName = (formData.get("lastName") as string)?.trim();
  const email = (formData.get("email") as string)?.trim();
  const phone = (formData.get("phone") as string)?.trim();
  const topic = (formData.get("topic") as string)?.trim();
  const describeYou = (formData.get("describeYou") as string)?.trim();
  const message = (formData.get("message") as string)?.trim();

  if (!firstName || !email || !message) {
    return { status: "error", message: "Please fill in all required fields." };
  }

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.GMAIL_USER,
      pass: process.env.GMAIL_APP_PASSWORD,
    },
  });

  const htmlBody = `
    <h2 style="font-family:sans-serif">New contact form submission</h2>
    <table style="font-family:sans-serif;font-size:15px;border-collapse:collapse">
      <tr><td style="padding:6px 16px 6px 0;font-weight:600">Name</td><td>${firstName} ${lastName}</td></tr>
      <tr><td style="padding:6px 16px 6px 0;font-weight:600">Email</td><td><a href="mailto:${email}">${email}</a></td></tr>
      <tr><td style="padding:6px 16px 6px 0;font-weight:600">Phone</td><td>${phone || "—"}</td></tr>
      <tr><td style="padding:6px 16px 6px 0;font-weight:600">Topic</td><td>${topic || "—"}</td></tr>
      <tr><td style="padding:6px 16px 6px 0;font-weight:600">Describes them</td><td>${describeYou || "—"}</td></tr>
    </table>
    <h3 style="font-family:sans-serif;margin-top:24px">Message</h3>
    <p style="font-family:sans-serif;font-size:15px;white-space:pre-line">${message}</p>
  `;

  try {
    await transporter.sendMail({
      from: `"Lassen Ale Works" <${process.env.GMAIL_USER}>`,
      to: "mattstormmedia@gmail.com",
      replyTo: email,
      subject: `Contact form: ${topic || "General"} — ${firstName} ${lastName}`,
      text: `Name: ${firstName} ${lastName}\nEmail: ${email}\nPhone: ${phone}\nTopic: ${topic}\nDescribes: ${describeYou}\n\n${message}`,
      html: htmlBody,
    });

    return { status: "success" };
  } catch (err) {
    console.error("Email send error:", err);
    return {
      status: "error",
      message: "Something went wrong. Please try again or call us directly.",
    };
  }
}
