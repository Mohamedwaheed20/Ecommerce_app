import * as nodemailer from 'nodemailer';
import { EventEmitter } from 'node:events';
export const Events= new EventEmitter();
export const sendEmail = async (mailOptions: nodemailer.SendMailOptions) => {
    try {
        const transporter = nodemailer.createTransport({
            host: process.env.email_host,
            port: +(process.env.email_port as string),
            secure: true,
            auth: {
            user: process.env.email_user,
            pass: process.env.email_password
        }
    });
    
    await transporter.sendMail(mailOptions);
    console.log('Email sent successfully');
    return true;
    } catch (error) {
        console.error('Error sending email:', error);
    }
}
Events.on('sendEmail', (data) => {
    sendEmail(data);
});