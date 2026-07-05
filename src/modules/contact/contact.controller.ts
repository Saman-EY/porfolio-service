import type { NextFunction, Request, Response } from "express";
import { Resend } from "resend";
import { verifyTurnstile } from "../../common/config/turnsTitle.js";

export const getUser = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    res.json({
      message: "data test for user!",
    });
  } catch (err) {
    next(err);
  }
};

export const SendEmail = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  const { name, email, message, turnstileToken } = req.body;

  try {
    // const isHuman = await verifyTurnstile(turnstileToken);
    // if (!isHuman) {
    //   const err = Object.assign(new Error("Captcha verification failed"), {
    //     status: 403,
    //   });
    //   return next(err);
    // }

    // *** WITH RESEND
    const resend = new Resend(process.env.RESEND_API_KEY);
    const info = await resend.emails.send({
      from: `Portfolio <onboarding@resend.dev>`, // use their domain until you verify yours
      to: process.env.SMTP_USER!, // your email
      replyTo: email,
      subject: `New message from ${name}`,
      html: `
         <p><strong>User name:</strong> ${name}</p>
         <p><strong>User Email:</strong> ${email}</p>
         <p><strong>Message:</strong> ${message}</p>
       `,
    });

    // *** WITH NODEMAILER
    // const transporter = nodemailer.createTransport({
    //   // host: process.env.SMTP_HOST,
    //   // port: Number(process.env.SMTP_PORT),
    //   // secure: false, // usually true for port 465
    //   service: "gmail",
    //   auth: {
    //     user: process.env.SMTP_USER,
    //     pass: process.env.SMTP_PASS,
    //   },
    // });

    // const mailOptions = {
    //   from: `"Saman Profolio No-Reply"`,
    //   to: process.env.SMTP_USER, // your email
    //   subject: "New Message From Profolio",
    //   replyTo: email,
    //   html: `
    //     <p><strong>User name:</strong> ${name}</p>
    //     <p><strong>User Email:</strong> ${email}</p>
    //     <p><strong>Message:</strong> ${message}</p>
    //   `,
    // };

    // const info = await transporter.sendMail(mailOptions);
    res.status(201).json({
      message: "Send Successfuly!",
    });
  } catch (error) {
    console.error("Email sending error:", error);
    next(error);
  }
};
