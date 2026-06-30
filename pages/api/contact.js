import nodemailer from 'nodemailer';

export default async function handler(req, res) {
    if (req.method !== 'POST') {
        return res.status(405).send({ message: 'Only POST requests allowed' });
    }

    const { name, email, message } = req.body;

    const transporter = nodemailer.createTransport({
        host: 'smtp.gmail.com',
        port: 587,
        secure: false,
        auth: {
            user: 'juansecolina21@gmail.com',
            pass: process.env.EMAIL_PASS
        }
    });

    try {
        await transporter.sendMail({
            from: 'juansecolina21@gmail.com',
            to: 'juansecolina21@gmail.com',
            replyTo: email,
            subject: `Nuevo mensaje desde tu portfolio`,
            text: message,
            html: `
                <p><strong>Nombre:</strong> ${name}</p>
                <p><strong>Email:</strong> ${email}</p>
                <p><strong>Mensaje:</strong></p>
                <p>${message}</p>
            `,
        });

        res.status(200).send({ success: true });
    } catch (error) {
        console.error('Error al enviar el correo:', error);
        res.status(500).send({ success: false });
    }
}
