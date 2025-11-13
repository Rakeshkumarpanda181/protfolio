import type { NextApiRequest, NextApiResponse } from "next";
import nodemailer from "nodemailer";
import fs from "fs";
import path from "path";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { name, email, message } = req.body || {};

  if (!name || !email || !message) {
    return res.status(400).json({ error: "Missing fields" });
  }

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  // If SMTP_HOST is not configured, run a development fallback: append message to a local log
  if (!process.env.SMTP_HOST) {
    try {
      const tmpDir = path.join(process.cwd(), "tmp");
      if (!fs.existsSync(tmpDir)) fs.mkdirSync(tmpDir, { recursive: true });
      const logPath = path.join(tmpDir, "emails.log");
      const entry = `${new Date().toISOString()}\t${name}\t${email}\t${message.replace(/\r?\n/g, " ")}\n`;
      fs.appendFileSync(logPath, entry, "utf8");
      return res.status(200).json({ ok: true, dev: true, savedTo: logPath });
    } catch (e) {
      return res.status(500).json({ error: "Failed to save email locally" });
    }
  }

  try {
    await transporter.sendMail({
      from: `${name} <${email}>`,
      to: process.env.CONTACT_EMAIL,
      subject: `Portfolio message from ${name}`,
      text: message,
      html: `<p>${message}</p>`,
    });

    return res.status(200).json({ ok: true });
  } catch (err) {
    return res.status(500).json({ error: "Failed to send email" });
  }
}
