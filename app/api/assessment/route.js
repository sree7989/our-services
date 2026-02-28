import nodemailer from "nodemailer";
import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const formData = await request.formData();

    const name = formData.get("name");
    const age = formData.get("age");
    const phone = formData.get("phone");
    const email = formData.get("email");
    const experience = formData.get("experience");
    const education = formData.get("education");
    const country = formData.get("country");
    const service = formData.get("service");
    const resumeFile = formData.get("resume");

    const referer = request.headers.get("referer") || "Direct Visit";

    // ✅ Prepare resume attachment
    let resumeAttachment = null;
    if (resumeFile && typeof resumeFile !== "string") {
      const buffer = Buffer.from(await resumeFile.arrayBuffer());
      resumeAttachment = {
        filename: resumeFile.name,
        content: buffer,
      };
    }

    // ✅ Correct transporter configuration (Using HOST + PORT)
    const transporter = nodemailer.createTransport({
      host: process.env.EMAIL_HOST,
      port: Number(process.env.EMAIL_PORT),
      secure: false, // 587 = TLS (false)
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    // ✅ ADMIN EMAIL
    await transporter.sendMail({
      from: process.env.EMAIL_FROM, // 🔥 use EMAIL_FROM
      to: process.env.EMAIL_USER,
      subject: `🚀 NEW ${service?.toUpperCase()} Lead - ${name}`,
      html: `
        <h2 style="color:#f97316;">New ${service} Lead Received</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Age:</strong> ${age}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Experience:</strong> ${experience}</p>
        <p><strong>Education:</strong> ${education}</p>
        <p><strong>Country Interested:</strong> ${country}</p>
        <p><strong>Resume:</strong> ${resumeAttachment ? "✅ Attached" : "❌ Not Provided"}</p>
        <p><strong>Landing Page:</strong> ${referer}</p>
        <hr/>
        <p style="font-size:12px;color:#777;">VJC Overseas Lead System</p>
      `,
      ...(resumeAttachment && { attachments: [resumeAttachment] }),
    });

    // ✅ AUTO REPLY TO USER
    await transporter.sendMail({
      from: process.env.EMAIL_FROM,
      to: email,
      subject: `✅ Thank You ${name} - ${service} Application Received`,
      html: `
        <h2 style="color:#f97316;">Thank You ${name}!</h2>
        <p>We’ve successfully received your <strong>${service}</strong> application.</p>
        <p>Our expert team will contact you within 24 hours.</p>

        <div style="background:#dbeafe;padding:20px;border-left:5px solid #3b82f6;margin:20px 0;">
          <p><strong>📞 Need Immediate Help?</strong></p>
          <p style="font-size:22px;color:#1e40af;"><strong>+91 91604 49000</strong></p>
        </div>

        <p style="font-size:13px;color:#666;">
          Regards,<br/>
          VJC Overseas Team<br/>
          Hyderabad | Bangalore | USA
        </p>
      `,
    });

    return NextResponse.json({ success: true });

  } catch (error) {
    console.error("Email Error:", error);
    return NextResponse.json({ error: "Failed" }, { status: 500 });
  }
}