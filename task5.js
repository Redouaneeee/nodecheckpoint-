const nodemailer = require("nodemailer");

async function sendEmail() {

    const testAccount = await nodemailer.createTestAccount();

    const transporter = nodemailer.createTransport({
        host: "smtp.ethereal.email",
        port: 587,
        secure: false,
        auth: {
            user: 'kian.kling@ethereal.email',
            pass: '5AWRRDjdVAgFT1Wekp'
        }
    });

    const info = await transporter.sendMail({
        from: 'kian.kling@ethereal.email',
        to: "talimohamedredouane@gmail.com",
        subject: "Hello ",
        text: "Hello im redouane im udsing Node.js",
        html: "<b>Hello im redouane im using Node.js</b>"
    });

    console.log("Message sent:", info.messageId);

    console.log("Preview URL:", nodemailer.getTestMessageUrl(info));
}

sendEmail();