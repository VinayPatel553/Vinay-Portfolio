import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { z } from "zod";

const formSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Please provide a valid email"),
  message: z.string().min(10, "Message should be at least 10 characters"),
});

export async function POST(request: Request) {
  if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
    return NextResponse.json(
      {
        success: false,
        message: "Email service is not configured.",
      },
      { status: 500 }
    );
  }

  try {
    const body = await request.json();
    const { name, email, message } = formSchema.parse(body);

    // ⭐ Gmail Transporter
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    await transporter.sendMail({
      from: `"Vinay Portfolio" <${process.env.SMTP_USER}>`,
      to: process.env.CONTACT_EMAIL ?? process.env.SMTP_USER,
      replyTo: email,
      subject: `Portfolio Inquiry from ${name}`,
      text: message,
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6;">
          <h2>New Portfolio Message</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Message:</strong></p>
          <p>${message}</p>
        </div>
      `,
    });

    await transporter.sendMail({
      from: `"Vinay Portfolio" <${process.env.SMTP_USER}>`,
      to: email,
      subject: "Thanks for reaching out 👋",
      text: "Thank you for your message! I’ve received it and will get back to you shortly.",
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6;">
          <h2>Thanks for reaching out!</h2>
          <p>Hi ${name},</p>
          <p>Appreciate you taking the time to contact me. I’ve received your message and will get back to you as soon as possible.</p>
          <p>Best,<br />Vinay Patel</p>
        </div>
      `,
    });

    return NextResponse.json({
      success: true,
      message: "Message sent successfully",
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { success: false, message: error.issues[0]?.message ?? "Invalid data" },
        { status: 422 }
      );
    }

    return NextResponse.json(
      {
        success: false,
        message:
          error instanceof Error ? error.message : "Failed to send the message",
      },
      { status: 500 }
    );
  }
}
