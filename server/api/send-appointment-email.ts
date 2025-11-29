import { defineEventHandler, readBody } from 'h3'
import nodemailer from 'nodemailer'

export default defineEventHandler(async (event) => {
  // Read form data from request body
  const body = await readBody(event)
  const { name, phone, service, date, message } = body

  // Validate required fields
  if (!name || !phone || !service || !date) {
    return {
      success: false,
      error: 'Missing required fields.'
    }
  }

  // Get runtime config
  const config = useRuntimeConfig()

  // Validate that SMTP credentials are configured
  if (!config.smtpUser || !config.smtpPassword) {
    return {
      success: false,
      error: 'Email service is not configured. Please check your environment variables.'
    }
  }

  // Configure Gmail SMTP transport
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    host: 'smtp.gmail.com',
    port: 587,
    secure: false, // true for 465, false for other ports
    auth: {
      user: config.smtpUser,
      pass: config.smtpPassword
    }
  })

  // Format date for better readability
  const formattedDate = new Date(date).toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })

  // Email content with nicely formatted HTML
  const mailOptions = {
    from: `Smile Dental Appointments <${config.smtpUser}>`,
    to: 'assisthem23@gmail.com',
    subject: `New Appointment Request - ${name}`,
    html: `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <style>
            body {
              font-family: Arial, sans-serif;
              line-height: 1.6;
              color: #333;
              max-width: 600px;
              margin: 0 auto;
              padding: 20px;
            }
            .header {
              background-color: #1976D2;
              color: white;
              padding: 20px;
              border-radius: 8px 8px 0 0;
              text-align: center;
            }
            .content {
              background-color: #f9f9f9;
              padding: 30px;
              border-radius: 0 0 8px 8px;
            }
            .detail-row {
              margin-bottom: 15px;
              padding: 10px;
              background-color: white;
              border-left: 4px solid #1976D2;
              border-radius: 4px;
            }
            .label {
              font-weight: bold;
              color: #1976D2;
              margin-bottom: 5px;
            }
            .value {
              color: #333;
            }
            .footer {
              margin-top: 20px;
              padding-top: 20px;
              border-top: 1px solid #ddd;
              font-size: 12px;
              color: #666;
              text-align: center;
            }
          </style>
        </head>
        <body>
          <div class="header">
            <h1>🦷 New Appointment Request</h1>
          </div>
          <div class="content">
            <div class="detail-row">
              <div class="label">Patient Name:</div>
              <div class="value">${name}</div>
            </div>
            
            <div class="detail-row">
              <div class="label">Phone Number:</div>
              <div class="value">${phone}</div>
            </div>
            
            <div class="detail-row">
              <div class="label">Requested Service:</div>
              <div class="value">${service}</div>
            </div>
            
            <div class="detail-row">
              <div class="label">Preferred Date:</div>
              <div class="value">${formattedDate}</div>
            </div>
            
            ${message ? `
            <div class="detail-row">
              <div class="label">Additional Message:</div>
              <div class="value">${message}</div>
            </div>
            ` : ''}
            
            <div class="footer">
              <p>This appointment request was submitted through the Smile Dental website.</p>
              <p>Please contact the patient at ${phone} to confirm the appointment.</p>
            </div>
          </div>
        </body>
      </html>
    `,
    // Plain text version for email clients that don't support HTML
    text: `
New Appointment Request

Patient Name: ${name}
Phone Number: ${phone}
Requested Service: ${service}
Preferred Date: ${formattedDate}
${message ? `Additional Message: ${message}` : ''}

---
This appointment request was submitted through the Smile Dental website.
Please contact the patient at ${phone} to confirm the appointment.
    `
  }

  try {
    // Verify transporter configuration
    await transporter.verify()
    
    // Send the email
    await transporter.sendMail(mailOptions)
    
    return { 
      success: true,
      message: 'Appointment request sent successfully.'
    }
  } catch (error: any) {
    console.error('Error sending email:', error)
    return {
      success: false,
      error: error.message || 'Failed to send email. Please try again later.'
    }
  }
})
