import nodemailer from 'nodemailer';

const mailSender = async (email, title, body) => {
    
    try {
        let transporter = nodemailer.createTransport(
            {
                type: 'OAuth2',
                host: process.env.MAIL_HOST,
                auth: {
                    user: process.env.MAIL_USER,
                    pass: process.env.MAIL_PASS
                },
                tls: {
                    rejectUnauthorized: false, // Only use for local testing
                },
            }
        )

        const mailOptions = {
            from:"StudyNotion || Harish Ghorui",
            to: `${email}`,
            subject: `${title}`,
            html: `${body}`
        };
        
        const mail = await transporter.sendMail(mailOptions);

        return mail;

    } catch (err) {
        console.log("Failed to send mail:", err.message);
    }
}

export default mailSender;