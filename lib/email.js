import nodemailer from 'nodemailer';

// Email configuration
const emailConfig = {
  host: process.env.SMTP_HOST || 'smtp.gmail.com',
  port: process.env.SMTP_PORT || 587,
  secure: false, // true for 465, false for other ports
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
};

// Create transporter
let transporter;
try {
  transporter = nodemailer.createTransporter(emailConfig);
} catch (error) {
  console.error('Email transporter configuration error:', error);
}

// Email templates
const templates = {
  welcome: (name, verificationLink) => ({
    subject: 'Welcome to Golden Thread - Verify Your Email',
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Welcome to Golden Thread</title>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; }
          .content { padding: 30px; background: #f9f9f9; }
          .button { display: inline-block; background: #667eea; color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; margin: 20px 0; }
          .footer { text-align: center; padding: 20px; color: #666; font-size: 14px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>Welcome to Golden Thread</h1>
            <p>Luxury Fashion at Your Fingertips</p>
          </div>
          <div class="content">
            <h2>Hello ${name}!</h2>
            <p>Thank you for joining Golden Thread. We're excited to have you as part of our fashion community.</p>
            <p>To complete your registration and start shopping our exclusive collection, please verify your email address:</p>
            <a href="${verificationLink}" class="button">Verify Email Address</a>
            <p>If the button doesn't work, copy and paste this link into your browser:</p>
            <p style="word-break: break-all; color: #667eea;">${verificationLink}</p>
            <p>This verification link will expire in 24 hours for security reasons.</p>
            <p>If you didn't create this account, please ignore this email.</p>
          </div>
          <div class="footer">
            <p>© 2024 Golden Thread. All rights reserved.</p>
            <p>Questions? Contact us at support@goldenthread.com</p>
          </div>
        </div>
      </body>
      </html>
    `,
    text: `Welcome to Golden Thread, ${name}! Please verify your email by visiting: ${verificationLink}`
  }),

  passwordReset: (name, resetLink) => ({
    subject: 'Golden Thread - Password Reset Request',
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Password Reset - Golden Thread</title>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: #dc3545; color: white; padding: 30px; text-align: center; }
          .content { padding: 30px; background: #f9f9f9; }
          .button { display: inline-block; background: #dc3545; color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; margin: 20px 0; }
          .footer { text-align: center; padding: 20px; color: #666; font-size: 14px; }
          .warning { background: #fff3cd; border: 1px solid #ffeaa7; padding: 15px; border-radius: 5px; margin: 20px 0; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>Password Reset Request</h1>
          </div>
          <div class="content">
            <h2>Hello ${name},</h2>
            <p>We received a request to reset your password for your Golden Thread account.</p>
            <p>Click the button below to create a new password:</p>
            <a href="${resetLink}" class="button">Reset Password</a>
            <p>If the button doesn't work, copy and paste this link into your browser:</p>
            <p style="word-break: break-all; color: #dc3545;">${resetLink}</p>
            <div class="warning">
              <strong>Security Notice:</strong>
              <ul>
                <li>This link will expire in 1 hour for security reasons</li>
                <li>If you didn't request this reset, please ignore this email</li>
                <li>Your password won't change until you create a new one</li>
              </ul>
            </div>
          </div>
          <div class="footer">
            <p>© 2024 Golden Thread. All rights reserved.</p>
            <p>Questions? Contact us at support@goldenthread.com</p>
          </div>
        </div>
      </body>
      </html>
    `,
    text: `Password reset request for Golden Thread. Reset your password: ${resetLink}`
  }),

  orderConfirmation: (name, order) => ({
    subject: `Order Confirmation #${order._id} - Golden Thread`,
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Order Confirmation - Golden Thread</title>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: #28a745; color: white; padding: 30px; text-align: center; }
          .content { padding: 30px; background: #f9f9f9; }
          .order-item { border-bottom: 1px solid #ddd; padding: 15px 0; }
          .total { background: #e9ecef; padding: 20px; margin: 20px 0; text-align: right; }
          .footer { text-align: center; padding: 20px; color: #666; font-size: 14px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>Order Confirmed!</h1>
            <p>Thank you for your purchase</p>
          </div>
          <div class="content">
            <h2>Hello ${name},</h2>
            <p>Your order has been confirmed and is being processed.</p>
            <h3>Order Details</h3>
            <p><strong>Order Number:</strong> #${order._id}</p>
            <p><strong>Order Date:</strong> ${new Date(order.createdAt).toLocaleDateString()}</p>
            
            <h3>Items Ordered</h3>
            ${order.items.map(item => `
              <div class="order-item">
                <strong>${item.name}</strong><br>
                Quantity: ${item.quantity} × $${item.price.toFixed(2)} = $${(item.quantity * item.price).toFixed(2)}
              </div>
            `).join('')}
            
            <div class="total">
              <h3>Order Total: $${order.total.toFixed(2)}</h3>
            </div>
            
            <p>We'll send you another email when your order ships with tracking information.</p>
          </div>
          <div class="footer">
            <p>© 2024 Golden Thread. All rights reserved.</p>
            <p>Questions about your order? Contact us at support@goldenthread.com</p>
          </div>
        </div>
      </body>
      </html>
    `,
    text: `Order confirmed #${order._id}. Total: $${order.total.toFixed(2)}`
  })
};

// Send email function
export async function sendEmail(to, templateName, templateData) {
  if (!transporter) {
    console.error('Email transporter not configured');
    return { success: false, error: 'Email service not configured' };
  }

  if (!templates[templateName]) {
    console.error('Email template not found:', templateName);
    return { success: false, error: 'Email template not found' };
  }

  try {
    const template = templates[templateName](...templateData);
    
    const mailOptions = {
      from: `"Golden Thread" <${process.env.SMTP_USER}>`,
      to,
      subject: template.subject,
      html: template.html,
      text: template.text
    };

    const info = await transporter.sendMail(mailOptions);
    
    console.log('Email sent successfully:', info.messageId);
    return { success: true, messageId: info.messageId };
    
  } catch (error) {
    console.error('Error sending email:', error);
    return { success: false, error: error.message };
  }
}

// Specific email functions
export const sendWelcomeEmail = (email, name, verificationToken) => {
  const verificationLink = `${process.env.FRONTEND_URL || 'http://localhost:3000'}/verify-email?token=${verificationToken}`;
  return sendEmail(email, 'welcome', [name, verificationLink]);
};

export const sendPasswordResetEmail = (email, name, resetToken) => {
  const resetLink = `${process.env.FRONTEND_URL || 'http://localhost:3000'}/reset-password?token=${resetToken}`;
  return sendEmail(email, 'passwordReset', [name, resetLink]);
};

export const sendOrderConfirmationEmail = (email, name, order) => {
  return sendEmail(email, 'orderConfirmation', [name, order]);
};

// Test email configuration
export async function testEmailConfiguration() {
  if (!transporter) {
    return { success: false, error: 'Transporter not configured' };
  }

  try {
    await transporter.verify();
    return { success: true, message: 'Email configuration is valid' };
  } catch (error) {
    return { success: false, error: error.message };
  }
}
