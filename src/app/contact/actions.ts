"use server";

import nodemailer from "nodemailer";

export async function sendContactEmail(formData: FormData) {
  try {
    const firstName = formData.get("firstName");
    const lastName = formData.get("lastName");
    const email = formData.get("email");
    const phone = formData.get("phone");
    const query = formData.get("query");

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: "armedico.official@gmail.com", 
      subject: `New ARmedico Inquiry from ${firstName} ${lastName}`,
      html: `
        <h3>New Digitalization Inquiry</h3>
        <p><strong>Name:</strong> ${firstName} ${lastName}</p>
        <p><strong>Email:</strong> ${email || "Not provided"}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Query:</strong></p>
        <p>${query}</p>
      `,
    };

    await transporter.sendMail(mailOptions);
    return { success: true };
    
  } catch (error) {
    console.error("Email error:", error);
    return { success: false };
  }
}