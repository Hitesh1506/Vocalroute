// Email Service for Notifications
const nodemailer = require('nodemailer');

class EmailService {
  constructor() {
    this.transporter = null;
    this.init();
  }

  init() {
    // Use Gmail SMTP for demo (in production, use proper email service)
    this.transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER || 'demo@vocalroute.com',
        pass: process.env.EMAIL_PASS || 'demo_password'
      }
    });
  }

  async sendDelayAlert(email, transport, delay) {
    const mailOptions = {
      from: 'VocalRoute <noreply@vocalroute.com>',
      to: email,
      subject: '🚨 Transport Delay Alert',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #ff6b6b;">🚨 Transport Delay Alert</h2>
          <p>Your monitored transport has been delayed:</p>
          <div style="background: #f5f5f5; padding: 15px; border-radius: 8px; margin: 15px 0;">
            <strong>${transport.name || transport.type}</strong><br>
            <span style="color: #ff6b6b;">Delayed by: ${delay}</span>
          </div>
          <p>Stay updated with VocalRoute!</p>
        </div>
      `
    };

    try {
      await this.transporter.sendMail(mailOptions);
      return true;
    } catch (error) {
      console.error('Email send failed:', error);
      return false;
    }
  }

  async sendRouteAlert(email, route) {
    const mailOptions = {
      from: 'VocalRoute <noreply@vocalroute.com>',
      to: email,
      subject: '✅ Route Now Available',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #4CAF50;">✅ Route Now Available</h2>
          <p>Good news! A route you were looking for is now available:</p>
          <div style="background: #f5f5f5; padding: 15px; border-radius: 8px; margin: 15px 0;">
            <strong>${route.from} → ${route.to}</strong><br>
            <span style="color: #4CAF50;">Mode: ${route.mode}</span>
          </div>
          <p>Check VocalRoute for details!</p>
        </div>
      `
    };

    try {
      await this.transporter.sendMail(mailOptions);
      return true;
    } catch (error) {
      console.error('Email send failed:', error);
      return false;
    }
  }

  async sendSearchUpdateAlert(email, search, updates) {
    const mailOptions = {
      from: 'VocalRoute <noreply@vocalroute.com>',
      to: email,
      subject: '🔄 Saved Search Update',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #2196F3;">🔄 Saved Search Update</h2>
          <p>Your saved search has new updates:</p>
          <div style="background: #f5f5f5; padding: 15px; border-radius: 8px; margin: 15px 0;">
            <strong>Search: "${search}"</strong><br>
            <span style="color: #2196F3;">Updates: ${updates}</span>
          </div>
          <p>Visit VocalRoute to see the latest information!</p>
        </div>
      `
    };

    try {
      await this.transporter.sendMail(mailOptions);
      return true;
    } catch (error) {
      console.error('Email send failed:', error);
      return false;
    }
  }
}

module.exports = new EmailService();