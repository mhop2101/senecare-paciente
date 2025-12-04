import nodemailer from 'nodemailer';

// Configure the transporter for Azure/Office 365
// Note: For production use with Client Credentials (Tenant ID, Client ID, Secret),
// you typically need to use OAuth2 or the Microsoft Graph API directly.
// Standard SMTP auth with Client Secret as password does not work.
// This configuration assumes you might be using a service account with SMTP enabled
// or you will adapt this to use a custom transport for Microsoft Graph.

export const transporter = nodemailer.createTransport({
    host: "smtp.office365.com",
    port: 587,
    secure: false, // true for 465, false for other ports
    auth: {
        // If using Basic Auth (SMTP AUTH), this would be the email and password.
        // For OAuth2, you need to configure the 'oauth2' type.
        user: process.env.SMTP_FROM,
        pass: process.env.CLIENT_SECRET, // Placeholder: Client Secret is NOT a password for SMTP.
    },
    tls: {
        ciphers: 'SSLv3',
        rejectUnauthorized: false
    }
});
