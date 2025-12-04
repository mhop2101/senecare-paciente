import { NextResponse } from "next/server";
import { renderToBuffer } from "@react-pdf/renderer";
import { transporter } from "@/app/lib/mailer";
import React from "react";
import { MyPdfDocument, MyPdfProps } from "@/app/components/pdf/MyPdfDocument";

export const runtime = "nodejs";

type RequestBody = {
    to: string;
    message?: string;
};

export async function POST(req: Request) {
    try {
        const body = (await req.json()) as RequestBody;

        if (!body.to) {
            return NextResponse.json(
                { error: "Missing 'to' email address" },
                { status: 400 }
            );
        }

        const messageText = body.message ?? "Hello from Senecare!";

        // Generate PDF
        const element = React.createElement(MyPdfDocument, {
            message: messageText,
        } as MyPdfProps);

        const pdfBuffer = await renderToBuffer(element as any);

        // Send email via Azure/Nodemailer
        await transporter.sendMail({
            from: process.env.SMTP_FROM,
            to: body.to,
            subject: "Here is your PDF attachment",
            text: `Hi!\n\nYour PDF is attached.\n\nMessage: ${messageText}`,
            attachments: [
                {
                    filename: "document.pdf",
                    content: pdfBuffer,
                    contentType: "application/pdf",
                },
            ],
        });

        return NextResponse.json({ ok: true });
    } catch (err) {
        console.error("Error sending email:", err);
        return NextResponse.json(
            { error: `Failed to send email with PDF: ${err}` },
            { status: 500 }
        );
    }
}
