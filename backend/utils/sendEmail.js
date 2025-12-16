import nodemailer from "nodemailer";

export const sendEmail = async (to, subject, html) => {
  const transporter = nodemailer.createTransport({
    service: "gmail",                 // use SMTP or production mail later
    auth: {
      user: process.env.MAIL_USER,    // your gmail
      pass: process.env.MAIL_PASS     // app password (not regular password)
    }
  });

  return transporter.sendMail({
    from: `"MediCare System" <${process.env.MAIL_USER}>`,
    to,
    subject,
    html
  });
};
