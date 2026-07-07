const nodemailer = require("nodemailer");

// Create email transporter
const createTransporter = () => {
  return nodemailer.createTransporter({
    host: process.env.EMAIL_HOST || "smtp.gmail.com",
    port: process.env.EMAIL_PORT || 587,
    secure: false,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });
};

// Send email
const sendEmail = async (options) => {
  try {
    const transporter = createTransporter();

    const mailOptions = {
      from: `CiviOne <${process.env.EMAIL_USER}>`,
      to: options.email,
      subject: options.subject,
      html: options.message,
    };

    await transporter.sendMail(mailOptions);
    console.log(`Email sent to ${options.email}`);
  } catch (error) {
    console.error("Email sending failed:", error);
    throw new Error("Email could not be sent");
  }
};

// Email templates
const emailTemplates = {
  welcome: (name) => `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #2563eb;">Welcome to CiviOne!</h2>
      <p>Hi ${name},</p>
      <p>Thank you for joining CiviOne, your AI-powered government companion.</p>
      <p>You can now:</p>
      <ul>
        <li>Chat with our AI assistant for government services</li>
        <li>Browse 500+ government services</li>
        <li>Report civic issues and track complaints</li>
        <li>Get personalized recommendations</li>
      </ul>
      <p>Get started by visiting your <a href="${process.env.NEXTAUTH_URL}/dashboard">dashboard</a>.</p>
      <p>Best regards,<br>The CiviOne Team</p>
    </div>
  `,

  complaintSubmitted: (name, complaintId) => `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #2563eb;">Complaint Submitted Successfully</h2>
      <p>Hi ${name},</p>
      <p>Your complaint has been submitted successfully.</p>
      <p><strong>Complaint ID:</strong> ${complaintId}</p>
      <p>We will verify your complaint within 24 hours and keep you updated on the progress.</p>
      <p>You can track your complaint status at any time from your <a href="${process.env.NEXTAUTH_URL}/complaints">complaints page</a>.</p>
      <p>Best regards,<br>The CiviOne Team</p>
    </div>
  `,

  complaintStatusUpdate: (name, complaintId, status, comment) => `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #2563eb;">Complaint Status Updated</h2>
      <p>Hi ${name},</p>
      <p>Your complaint status has been updated.</p>
      <p><strong>Complaint ID:</strong> ${complaintId}</p>
      <p><strong>New Status:</strong> ${status}</p>
      ${comment ? `<p><strong>Update:</strong> ${comment}</p>` : ""}
      <p>View full details on your <a href="${process.env.NEXTAUTH_URL}/complaints/${complaintId}">complaint page</a>.</p>
      <p>Best regards,<br>The CiviOne Team</p>
    </div>
  `,

  passwordReset: (name, resetLink) => `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #2563eb;">Password Reset Request</h2>
      <p>Hi ${name},</p>
      <p>You requested to reset your password. Click the button below to reset it:</p>
      <p style="text-align: center; margin: 30px 0;">
        <a href="${resetLink}" style="background-color: #2563eb; color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; display: inline-block;">Reset Password</a>
      </p>
      <p>This link will expire in 1 hour.</p>
      <p>If you didn't request this, please ignore this email.</p>
      <p>Best regards,<br>The CiviOne Team</p>
    </div>
  `,
};

module.exports = {
  sendEmail,
  emailTemplates,
};
