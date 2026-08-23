import nodemailer from "nodemailer";

let transporter;

const createTransporter = () => {
  return nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 587,
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
};

const connectNodmailer = async () => {
  try {
    if (!transporter) {
      transporter = createTransporter();
    }

    await transporter.verify();
    console.log("SMTP transporter is connected.");
    return transporter;
  } catch (err) {
    console.log("SMTP connection error: ", err.message);
  }
};

export default connectNodmailer;