import { NextResponse as res } from "next/server";
import connectNodmailer from "@/lib/nodemailer.js";

export const POST = async (req) => {
    try {
        const formData = await req.json();
        const transporter = await connectNodmailer();
        await transporter.sendMail({
            from: `Tanveer Portfolio <${process.env.SMTP_USER}>`,
            to: process.env.SMTP_USER,
            replyTo: `${formData.name} <${formData.email}>`,
            subject: `Tanveer Portfolio! New message from ${formData.name}`,
            text: `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
        });

        return res.json({ message: "Message sent successfully!" }, { status: 200 });
    } catch (err) {
        return res.json({ message: err.message }, { status: 500 });
    }
}