
import nodemailer from "nodemailer";
import { configDotenv } from "dotenv";


configDotenv();

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 465, 
  secure: true, 
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});


transporter.verify((error, success) => {
  if (error) {
    console.error("SMTP connection failed:", error);
  } else {
    console.log("✅ Server is ready to send emails");
  }
});
console.log("DEBUG email user:", `"${process.env.EMAIL_USER}"`);
console.log("DEBUG email pass length:", process.env.EMAIL_PASS?.length);


transporter.verify((error, success) => {
  if (error) {
    console.error("SMTP error:", error);
  } else {
    console.log("✅ SMTP server is ready:", success);
  }
});
console.log(transporter.options.auth)

// function to send email
export const sendWelcomeEmail = async (to, name) => {
  try {
    const mailOptions = {
      from: `"MD Codes" <process.env.EMAIL_USER>`,
to,
subject: "✨😊 Welcome to Ramadan Companion!",
html: `
  <h2>Hi ${name},</h2>
  <p>Welcome to <strong> Your Ramadan Companion</strong>!</p>
  <h1> Ramadan Mubarak!🌙✨</h1>
  <p>We’re thrilled to have you onboard. we hope to recieve your honest review or feedback.</p>
  <p>Get started today on a journey to strengthen your faith Insha Allah!! 🤩🤲🤲</p>
  <br/>
  <p>AhsanaLLahu Ilaykum!,</p>
  <p>MD Codes👨‍💻</p>

      `,
    };

    await transporter.sendMail(mailOptions);
    console.log("✅ Welcome email sent to:", to);
  } catch (error) {
    console.error("❌ Error sending email:", error.message);
  }
};
