# Email Integration with Resend

This document explains how to integrate Resend email service into the Wa-aas application.

## Overview

The Email Manager allows you to:
- Send individual emails with plain text or HTML
- Send bulk email campaigns
- Use email templates with variable placeholders
- Track delivery, opens, and clicks
- Manage email subscriber lists
- Monitor engagement analytics

## Setup Instructions

### 1. Create a Resend Account

1. Visit [https://resend.com/](https://resend.com/)
2. Sign up for a free account (includes 3,000 emails/month, 100 emails/day)
3. Verify your email address

### 2. Get Your API Key

From your Resend dashboard:
1. Navigate to **API Keys** in the sidebar
2. Click **Create API Key**
3. Give it a name (e.g., "Wa-aas Production")
4. Select permissions (Full Access recommended)
5. Copy the API key (starts with `re_`)

### 3. Configure Domain (Optional but Recommended)

To send from your own domain instead of `onboarding@resend.dev`:

1. Go to **Domains** in Resend dashboard
2. Click **Add Domain**
3. Enter your domain (e.g., `yourdomain.com`)
4. Add the DNS records shown to your domain provider
5. Wait for verification (usually takes a few minutes)

### 4. Configure Environment Variables

Add these to your `.env` file:

```bash
# Resend Email Configuration
VITE_RESEND_API_KEY=re_your_api_key_here
```

### 5. Update the Email Configuration

Edit `/lib/email.ts` and update the sender email:

```typescript
const RESEND_API_KEY = import.meta.env.VITE_RESEND_API_KEY || 'YOUR_RESEND_API_KEY';

// Update the default "from" address to match your verified domain
from: options?.from || 'noreply@yourdomain.com',
```

## Usage

### Access Email Manager

Navigate to **Marketing** → **Campaigns** → **Email Manager** from the sidebar.

### Send a Single Email

1. Click "Send Email" button
2. Enter recipient email address
3. Optionally select a template
4. Enter subject line
5. Type your message (use HTML mode toggle for rich formatting)
6. Click "Send Email"

**Example Plain Text:**
```
Hi John,

Welcome to our platform! We're excited to have you.

Best regards,
The Team
```

**Example HTML:**
```html
<h1>Welcome to Our Platform!</h1>
<p>Hi John,</p>
<p>We're excited to have you on board.</p>
<p>Best regards,<br>The Team</p>
```

### Send Bulk Email Campaign

1. Click "Bulk Send" button
2. Optionally select an email list
3. Enter recipient email addresses (one per line or comma-separated)
4. Enter subject line
5. Toggle HTML mode if using rich formatting
6. Type your message
7. Click "Send Bulk Email"

### Using Templates

Templates help you send consistent emails quickly:

1. Navigate to the "Templates" tab
2. Browse available templates
3. Click "Use Template" to populate the send email form
4. Replace variables in curly braces (e.g., `{name}`) with actual values
5. Customize as needed and send

**Creating a New Template:**
- Click "New Template" in the Templates tab
- Enter template name and category
- Write your email with variable placeholders
- Variables use `{variable_name}` format
- Save the template for reuse

### Managing Email Lists

1. Navigate to the "Lists" tab
2. View existing subscriber lists
3. Click "New List" to create a new list
4. Add subscribers, tags, and descriptions
5. Use lists in bulk campaigns

## Email Format

### Plain Text Emails
Simple, text-only emails without formatting:
- Fast to load
- Compatible with all email clients
- Better for transactional emails
- Less likely to be marked as spam

### HTML Emails
Rich, formatted emails with styling:
- Include images, colors, and layouts
- Better for marketing campaigns
- Higher engagement rates
- Use inline CSS for best compatibility

## Features

### Message History
View all sent emails with:
- Delivery status
- Open tracking
- Click tracking
- Timestamps
- Search and filtering

### Campaigns
Create and manage bulk email campaigns:
- Schedule sends for later
- Track delivery, open, and click rates
- Monitor bounces and failures
- View detailed analytics

### Templates
Reusable email templates with:
- Subject line templates
- Variable placeholders
- HTML and plain text versions
- Categories for organization
- Usage tracking

### Lists
Subscriber list management:
- Organize contacts by segment
- Tag subscribers
- Track list growth
- Export/import subscribers

### Analytics
Comprehensive email metrics:
- Total sent/delivered
- Open rate (industry avg: 20-25%)
- Click rate (industry avg: 2-5%)
- Bounce rate
- Unsubscribe rate
- 30-day trends

## API Endpoints

The Email integration uses the Resend REST API:

### Send Email
```
POST https://api.resend.com/emails
```

### Get Email Status
```
GET https://api.resend.com/emails/{email_id}
```

## Pricing

Resend offers generous free tier and scalable pricing:

### Free Tier
- 3,000 emails/month
- 100 emails/day
- All features included
- Perfect for testing and small projects

### Paid Plans
- **$20/month**: 50,000 emails/month
- **$80/month**: 250,000 emails/month
- **$250/month**: 1,000,000 emails/month
- Volume discounts available

## Best Practices

### 1. Email Content
- **Clear Subject Lines**: Keep under 50 characters
- **Personalization**: Use recipient names and relevant data
- **Single CTA**: One clear call-to-action per email
- **Mobile-Friendly**: 60% of emails are opened on mobile
- **Alt Text**: Include for all images
- **Unsubscribe Link**: Always include (legal requirement)

### 2. Deliverability
- **Domain Authentication**: Set up SPF, DKIM, and DMARC
- **Warm Up**: Start with small volumes and gradually increase
- **List Hygiene**: Remove bounced and unsubscribed emails
- **Engagement**: Remove inactive subscribers after 6-12 months
- **Avoid Spam Triggers**: No ALL CAPS, excessive exclamation marks, or spam words

### 3. Timing
- **Best Days**: Tuesday, Wednesday, Thursday
- **Best Times**: 10 AM, 2 PM (recipient's local time)
- **Avoid**: Monday mornings, Friday afternoons, weekends
- **Frequency**: No more than 2-3 marketing emails per week

### 4. Testing
- **A/B Testing**: Test subject lines, content, and send times
- **Preview**: Test on multiple devices and email clients
- **Spam Check**: Use tools to check spam score before sending
- **Small Batch First**: Send to small group before full campaign

### 5. Compliance
- **CAN-SPAM Act** (US)
- **GDPR** (EU)
- **CASL** (Canada)
- **PECR** (UK)

Key requirements:
- Include physical mailing address
- Clear unsubscribe mechanism
- Honor opt-outs within 10 days
- Don't use misleading subject lines
- Obtain consent before sending marketing emails

## HTML Email Best Practices

### Structure
```html
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Email Title</title>
</head>
<body style="margin: 0; padding: 0; font-family: Arial, sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0">
          <!-- Email content here -->
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
```

### Inline CSS
Always use inline styles for maximum compatibility:
```html
<p style="color: #333333; font-size: 16px; line-height: 1.5; margin: 0 0 16px 0;">
  Your content here
</p>
```

### Responsive Design
```html
<style>
  @media only screen and (max-width: 600px) {
    .container {
      width: 100% !important;
    }
  }
</style>
```

## Template Variables

Use variables to personalize emails:

```
Hi {name},

Your order #{order_id} has been confirmed!

Total: ${amount}
Expected delivery: {delivery_date}

Thanks for shopping at {company_name}!
```

Replace variables programmatically:
```javascript
import { replaceTemplateVariables } from './lib/email';

const personalizedEmail = replaceTemplateVariables(
  template.content,
  {
    name: 'John Doe',
    order_id: '12345',
    amount: '99.99',
    delivery_date: 'March 20, 2024',
    company_name: 'Your Company'
  }
);
```

## Troubleshooting

### Emails Not Sending
1. ✅ Check API key is correct in `.env`
2. ✅ Verify domain is verified in Resend dashboard
3. ✅ Check Resend dashboard for error messages
4. ✅ Ensure you haven't exceeded rate limits
5. ✅ Check network connectivity

### Low Open Rates
1. 📧 Improve subject lines (A/B test)
2. 🕐 Send at optimal times
3. 📱 Ensure mobile-friendly design
4. 👤 Use sender name, not just email address
5. 🎯 Segment your audience

### High Bounce Rate
1. 🧹 Clean your email list regularly
2. ✉️ Verify email addresses before adding
3. 🔍 Remove invalid domains
4. 📊 Monitor bounce types (hard vs soft)
5. 🚫 Remove hard bounces immediately

### Spam Complaints
1. ✅ Only email people who opted in
2. 📝 Include clear unsubscribe link
3. 🎯 Send relevant, valuable content
4. ⏰ Don't email too frequently
5. 🏢 Use professional sending domain

### HTML Not Rendering
1. 📧 Use inline CSS
2. 📊 Use tables for layout
3. 🖼️ Host images externally
4. 🧪 Test in multiple email clients
5. ✅ Include plain text alternative

## Development Mode

In development, the email functions return mock data without actually sending emails. This allows you to:
- Test the UI and workflows
- See how analytics work
- Develop features without sending real emails

To enable real email sending:
1. Add your Resend API key to `.env`
2. Verify your domain in Resend dashboard
3. Update the `from` address in `/lib/email.ts`

## Monitoring & Analytics

Track these key metrics:

### Deliverability Metrics
- **Delivery Rate**: Should be >95%
- **Bounce Rate**: Should be <5%
- **Spam Complaint Rate**: Should be <0.1%

### Engagement Metrics
- **Open Rate**: 20-25% is average
- **Click Rate**: 2-5% is average
- **Click-to-Open Rate**: 10-15% is good
- **Conversion Rate**: Varies by industry

### List Health Metrics
- **List Growth Rate**: Track new subscribers
- **Unsubscribe Rate**: Should be <0.5%
- **Inactive Rate**: >6 months no opens

## Alternative Email Providers

If you prefer a different email provider, the code can be adapted for:

- **SendGrid**: Most popular, great documentation
- **Mailgun**: Developer-friendly, good for transactional
- **AWS SES**: Cheap at scale, requires warm-up
- **Postmark**: Excellent deliverability, transactional focus
- **Brevo (Sendinblue)**: Good all-in-one marketing platform
- **Mailjet**: Good international delivery

To switch providers, modify `/lib/email.ts` with the new API endpoints and authentication method.

## Advanced Features

### Webhooks
Set up webhooks in Resend to receive real-time events:
- Email delivered
- Email opened
- Link clicked
- Email bounced
- Spam complaint

### Attachments
```javascript
await sendEmail(
  'recipient@example.com',
  'Your Invoice',
  'Please find your invoice attached.',
  {
    attachments: [{
      filename: 'invoice.pdf',
      content: base64Content,
      contentType: 'application/pdf',
      size: fileSize
    }]
  }
);
```

### CC and BCC
```javascript
await sendEmail(
  ['recipient@example.com'],
  'Subject',
  'Content',
  {
    cc: ['cc@example.com'],
    bcc: ['bcc@example.com']
  }
);
```

### Reply-To
```javascript
await sendEmail(
  'recipient@example.com',
  'Subject',
  'Content',
  {
    replyTo: 'support@yourdomain.com'
  }
);
```

## Resources

- [Resend Documentation](https://resend.com/docs)
- [Resend API Reference](https://resend.com/docs/api-reference)
- [Email Design Best Practices](https://www.campaignmonitor.com/resources/)
- [HTML Email Templates](https://github.com/leemunroe/responsive-html-email-template)
- [Can I Email?](https://www.caniemail.com/) - CSS support in email clients
- [Email on Acid](https://www.emailonacid.com/) - Email testing tool
- [Litmus](https://www.litmus.com/) - Email preview and testing

## Support

For issues with:
- **Resend API**: Contact Resend support at https://resend.com/support
- **Application Integration**: Check this documentation or contact your development team

## Next Steps

1. ✅ Set up Resend account
2. ✅ Add API key to `.env`
3. ✅ Verify your sending domain
4. ✅ Create your first email template
5. ✅ Send a test email
6. ✅ Import your subscriber lists
7. ✅ Launch your first campaign
8. ✅ Monitor analytics and optimize