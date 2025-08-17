const nodemailer = require('nodemailer');

async function sendEmail() {
  let transporter = nodemailer.createTransport({
    service: 'gmail', // or another email service
    auth: {
      user: 'YOUR_EMAIL@gmail.com',
      pass: 'YOUR_PASSWORD'
    }
  });

  let info = await transporter.sendMail({
    from: '"NodeJS Test" <YOUR_EMAIL@gmail.com>',
    to: 'YOUR_EMAIL@gmail.com',
    subject: 'Test Email',
    text: 'Hello from Node.js!'
  });

  console.log('Email sent: ' + info.response);
}

sendEmail();
