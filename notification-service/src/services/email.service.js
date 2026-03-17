import emailClient from '../config/email.js';
import logger from '../config/logger.js';

class EmailService {
  async sendWelcomeEmail(user) {
    const subject = 'Welcome to NeoBank!';
    const html = `
      <h1>Welcome ${user.firstName}!</h1>
      <p>Thank you for joining NeoBank. We're excited to have you on board!</p>
      <p>Start exploring our banking services and enjoy seamless transactions.</p>
    `;
    const text = `Welcome ${user.firstName}! Thank you for joining NeoBank.`;

    return this.sendEmail({
      to: user.email,
      subject,
      html,
      text
    });
  }

  async sendPasswordResetEmail(user, resetToken) {
    const resetLink = `${process.env.FRONTEND_URL}/reset-password?token=${resetToken}`;
    const subject = 'Reset Your NeoBank Password';
    const html = `
      <h1>Password Reset Request</h1>
      <p>Click the link below to reset your password (valid for 1 hour):</p>
      <a href="${resetLink}">${resetLink}</a>
      <p>If you didn't request this, please ignore this email.</p>
    `;
    const text = `Reset your password here: ${resetLink}`;

    return this.sendEmail({
      to: user.email,
      subject,
      html,
      text
    });
  }

  async sendPaymentReceiptEmail(user, payment) {
    const subject = `Payment Receipt: $${payment.amount}`;
    const html = `
      <h1>Payment Completed</h1>
      <p>Your payment of $${payment.amount} to ${payment.recipient} has been completed.</p>
      <p>Transaction ID: ${payment.transactionId}</p>
      <p>Date: ${new Date(payment.completedAt).toLocaleString()}</p>
    `;
    const text = `Payment of $${payment.amount} to ${payment.recipient} completed. Transaction ID: ${payment.transactionId}`;

    return this.sendEmail({
      to: user.email,
      subject,
      html,
      text
    });
  }

  async sendPaymentFailedEmail(user, payment) {
    const subject = 'Payment Failed';
    const html = `
      <h1>Payment Failed</h1>
      <p>Your payment of $${payment.amount} to ${payment.recipient} failed.</p>
      <p>Please check your account balance and try again.</p>
    `;
    const text = `Payment of $${payment.amount} failed. Please try again.`;

    return this.sendEmail({
      to: user.email,
      subject,
      html,
      text
    });
  }

  async sendLoanApprovedEmail(user, loan) {
    const subject = 'Your Loan Has Been Approved!';
    const html = `
      <h1>Loan Approved</h1>
      <p>Congratulations! Your loan of $${loan.amount} has been approved.</p>
      <p>The funds will be credited to your account within 24 hours.</p>
    `;
    const text = `Your loan of $${loan.amount} has been approved.`;

    return this.sendEmail({
      to: user.email,
      subject,
      html,
      text
    });
  }

  async sendKYCUpdatedEmail(user, kycStatus) {
    const subject = 'KYC Status Updated';
    const html = `
      <h1>KYC Status Update</h1>
      <p>Your KYC verification status is now: <strong>${kycStatus}</strong></p>
      <p>${kycStatus === 'verified' ? 'You now have full access to all banking features.' : 'Please check your dashboard for more information.'}</p>
    `;
    const text = `Your KYC status is now: ${kycStatus}`;

    return this.sendEmail({
      to: user.email,
      subject,
      html,
      text
    });
  }

  async sendEmail({ to, subject, html, text }) {
    try {
      return await emailClient.sendEmail({ to, subject, html, text });
    } catch (error) {
      logger.error('Email service error:', error);
      throw error;
    }
  }
}

export default new EmailService();