// sendMail.js
import jwt from 'jsonwebtoken';
import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

export const sendMail = (email) => {
  const token = jwt.sign({ email }, process.env.EMAIL_SECRET, { expiresIn: '1h' });

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  });

  const url = `http://localhost:3000/user/verify/${token}`;

  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: email,
    subject: "Email Confirmation",
    html: `<p>Click to confirm your email: <a href="${url}">Verify</a></p>`
  };

  return transporter.sendMail(mailOptions);
};
