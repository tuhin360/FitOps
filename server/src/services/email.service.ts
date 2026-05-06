import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT) || 2525,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

interface EmailOptions {
  to: string;
  subject: string;
  html: string;
}

export const sendEmail = async (options: EmailOptions): Promise<void> => {
  await transporter.sendMail({
    from: `"FitOps Gym" <${process.env.SMTP_FROM || 'noreply@fitops.com'}>`,
    to: options.to,
    subject: options.subject,
    html: options.html,
  });
};

export const bookingConfirmationEmail = (
  userName: string,
  className: string,
  scheduleTime: Date
): string => `
<div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;background:#0a0a0f;color:#ffffff;padding:40px;border-radius:12px;">
  <h1 style="color:#e8ff3d;margin-bottom:8px;">FitOps</h1>
  <h2 style="color:#ffffff;margin-bottom:24px;">Booking Confirmed! 🎉</h2>
  <p>Hi <strong>${userName}</strong>,</p>
  <p>Your class booking has been confirmed. Here are the details:</p>
  <div style="background:#1a1a2e;border-radius:8px;padding:20px;margin:24px 0;">
    <p style="margin:0 0 8px;"><span style="color:#e8ff3d;font-weight:bold;">Class:</span> ${className}</p>
    <p style="margin:0;"><span style="color:#e8ff3d;font-weight:bold;">Schedule:</span> ${scheduleTime.toLocaleString()}</p>
  </div>
  <p>We look forward to seeing you! Remember to bring your water bottle and arrive 5 minutes early.</p>
  <p style="margin-top:32px;color:#888;">— The FitOps Team</p>
</div>
`;

export const subscriptionConfirmationEmail = (
  userName: string,
  planName: string,
  endDate: Date
): string => `
<div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;background:#0a0a0f;color:#ffffff;padding:40px;border-radius:12px;">
  <h1 style="color:#e8ff3d;margin-bottom:8px;">FitOps</h1>
  <h2 style="color:#ffffff;margin-bottom:24px;">Subscription Active! 💪</h2>
  <p>Hi <strong>${userName}</strong>,</p>
  <p>Your membership is now active. Here are your subscription details:</p>
  <div style="background:#1a1a2e;border-radius:8px;padding:20px;margin:24px 0;">
    <p style="margin:0 0 8px;"><span style="color:#e8ff3d;font-weight:bold;">Plan:</span> ${planName}</p>
    <p style="margin:0;"><span style="color:#e8ff3d;font-weight:bold;">Valid Until:</span> ${endDate.toLocaleDateString()}</p>
  </div>
  <p>You now have full access to all gym facilities and can book classes from your dashboard.</p>
  <p style="margin-top:32px;color:#888;">— The FitOps Team</p>
</div>
`;
