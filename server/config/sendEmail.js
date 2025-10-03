import { Resend } from 'resend';
import dotenv from 'dotenv'
dotenv.config()

let resend = null;

if (!process.env.RESEND_API) {
    console.warn("⚠️ RESEND_API missing — emails will be mocked.");
    // Mock resend to avoid crashes
    resend = {
        emails: {
            send: async () => {
                console.log("📧 Mock email sent (no RESEND_API provided).");
                return { mock: true };
            }
        }
    };
} else {
    resend = new Resend(process.env.RESEND_API);
}

const sendEmail = async ({ sendTo, subject, html }) => {
    try {
        const { data, error } = await resend.emails.send({
            from: 'Binkeyit <noreply@ayushimishra873.co.in>',
            to: sendTo,
            subject: subject,
            html: html,
        });

        if (error) {
            return console.error({ error });
        }

        return data;
    } catch (error) {
        console.log(error);
    }
}

export default sendEmail;


