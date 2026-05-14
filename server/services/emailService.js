import nodemailer from "nodemailer";

export const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});
export const welcomeTemplate = (name) => `
<h1>Welcome ${name}</h1>
<p>Your student account has been created.</p>
`;