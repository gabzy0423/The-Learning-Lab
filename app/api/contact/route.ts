import nodemailer from "nodemailer";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const maxRequestBytes = 12_000;

function textField(value: unknown, maxLength: number) {
  if (typeof value !== "string") return null;
  const text = value.trim();
  return text && text.length <= maxLength ? text : null;
}

export async function POST(request: Request) {
  if (!request.headers.get("content-type")?.includes("application/json")) {
    return Response.json({ success: false }, { status: 415 });
  }

  const contentLength = Number(request.headers.get("content-length"));
  if (Number.isFinite(contentLength) && contentLength > maxRequestBytes) {
    return Response.json({ success: false }, { status: 413 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ success: false }, { status: 400 });
  }

  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return Response.json({ success: false }, { status: 400 });
  }

  const fields = body as Record<string, unknown>;
  // shortcut: the honeypot catches simple bots; add shared rate limiting if abuse appears.
  if (typeof fields.website === "string" && fields.website.trim()) {
    return Response.json({ success: true });
  }

  const firstName = textField(fields.firstName, 80);
  const lastName = textField(fields.lastName, 80);
  const companyValue = fields.companyName ?? "";
  const companyName = typeof companyValue === "string" ? companyValue.trim() : null;
  const email = textField(fields.email, 254);
  const message = textField(fields.message, 5000);
  const phoneValue = fields.phone ?? "";
  const phone = typeof phoneValue === "string" ? phoneValue.trim() : null;

  if (
    !firstName ||
    !lastName ||
    companyName === null ||
    companyName.length > 160 ||
    !email ||
    !emailPattern.test(email) ||
    !message ||
    phone === null ||
    phone.length > 40
  ) {
    return Response.json({ success: false }, { status: 400 });
  }

  const smtpHost = process.env.SMTP_HOST || "smtp.hostinger.com";
  const smtpPort = Number(process.env.SMTP_PORT || "465");
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;

  if (!smtpUser || !smtpPass || ![465, 587].includes(smtpPort)) {
    return Response.json({ success: false }, { status: 503 });
  }

  const transporter = nodemailer.createTransport({
    host: smtpHost,
    port: smtpPort,
    secure: smtpPort === 465,
    auth: { user: smtpUser, pass: smtpPass },
    requireTLS: smtpPort === 587,
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 20_000,
  });

  try {
    await transporter.sendMail({
      from: { name: "The Learning Lab", address: smtpUser },
      to: smtpUser,
      replyTo: email,
      subject: "New contact form inquiry",
      text: [
        `Name: ${firstName} ${lastName}`,
        `Company: ${companyName || "Not provided"}`,
        `Email: ${email}`,
        `Phone: ${phone || "Not provided"}`,
        "",
        "Message:",
        message,
      ].join("\n"),
    });
  } catch (error) {
    console.error("Contact form email delivery failed.", error instanceof Error ? error.name : "Unknown error");
    return Response.json({ success: false }, { status: 502 });
  }

  return Response.json({ success: true });
}
