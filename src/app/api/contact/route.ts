import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { Resend } from "resend";
import { z } from "zod";

const resend = new Resend(process.env.RESEND_API_KEY);

const ContactSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  phone: z.string().optional(),
  subject: z.string().min(5).max(200),
  message: z.string().min(10).max(2000),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const validated = ContactSchema.safeParse(body);
    if (!validated.success) {
      return NextResponse.json({ error: "Invalid form data", details: validated.error.flatten() }, { status: 400 });
    }

    const { name, email, phone, subject, message } = validated.data;
    const refNumber = `W-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${Math.floor(Math.random() * 10000).toString().padStart(4, '0')}`;

    await prisma.enquiry.create({ data: { name, email, phone, subject, message, refNumber } });

    await resend.emails.send({
      from: process.env.EMAIL_FROM || "onboarding@resend.dev",
      to: process.env.EMAIL_TO || "westtronengrltd@gmail.com",
      subject: `New Enquiry: ${subject} [${refNumber}]`,
      html: `<h2>New Website Enquiry</h2><p><strong>Reference:</strong> ${refNumber}</p><p><strong>Name:</strong> ${name}</p><p><strong>Email:</strong> ${email}</p><p><strong>Phone:</strong> ${phone || 'N/A'}</p><p><strong>Subject:</strong> ${subject}</p><p><strong>Message:</strong></p><p>${message.replace(/\n/g, '<br/>')}</p><hr/><p style="color: #666; font-size: 12px;">Sent from WESTTRON Engineering Website</p>`,
    });

    return NextResponse.json({ success: true, refNumber });
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}