# Senecare Nuevo

This is a [Next.js](https://nextjs.org) project.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## API Documentation

### Send Email with PDF

Sends an email with a generated PDF attachment to the specified recipient.

**Endpoint:** `POST /api/send-email`

**Request Body:**

```json
{
  "to": "recipient@example.com",
  "message": "Optional message content for the PDF"
}
```

**Environment Variables:**

Ensure you have a `.env.local` file with the following keys:

```env
TENANT_ID=your_tenant_id
CLIENT_ID=your_client_id
CLIENT_SECRET=your_client_secret
SMTP_FROM=noreply@senecare.com
```

**Note on Email Sending:**
The current implementation uses `nodemailer` configured for Office 365. Depending on your Azure configuration (Client Credentials vs SMTP Auth), you may need to adjust `app/lib/mailer.ts` to use a specific transport or OAuth2 flow.
