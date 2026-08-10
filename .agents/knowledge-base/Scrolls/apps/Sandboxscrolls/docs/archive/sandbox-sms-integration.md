# SMS Integration with Sinch

This document explains how to integrate Sinch SMS service into the Wa-aas application.

## Overview

The SMS Manager allows you to:
- Send individual SMS messages
- Send bulk SMS campaigns
- Use message templates
- Track delivery status and analytics
- Monitor costs and response rates

## Setup Instructions

### 1. Create a Sinch Account

1. Visit [https://www.sinch.com/](https://www.sinch.com/)
2. Sign up for a free account
3. Navigate to the **Dashboard** → **SMS** section
4. Create a new Service Plan ID

### 2. Get Your API Credentials

From your Sinch dashboard, you'll need:
- **Service Plan ID**: Found in SMS → Service Plan settings
- **API Token**: Generate from the API Keys section

### 3. Configure Environment Variables

Add these to your `.env` file:

```bash
# Sinch SMS Configuration
VITE_SINCH_SERVICE_PLAN_ID=your_service_plan_id_here
VITE_SINCH_API_TOKEN=your_api_token_here
```

### 4. Update the SMS Configuration

Edit `/lib/sms.ts` and replace the placeholder values:

```typescript
const SINCH_SERVICE_PLAN_ID = import.meta.env.VITE_SINCH_SERVICE_PLAN_ID || 'YOUR_SERVICE_PLAN_ID';
const SINCH_API_TOKEN = import.meta.env.VITE_SINCH_API_TOKEN || 'YOUR_API_TOKEN';
```

## Usage

### Access SMS Manager

Navigate to **Marketing** → **Campaigns** → **SMS Manager** from the sidebar.

### Send a Single SMS

1. Click "Send SMS" button
2. Enter recipient phone number in E.164 format (e.g., `+15551234567`)
3. Optionally select a template
4. Type your message (max 160 characters)
5. Click "Send SMS"

### Send Bulk SMS

1. Click "Bulk Send" button
2. Enter recipient phone numbers (one per line or comma-separated)
3. Type your message
4. Click "Send Bulk SMS"
5. Review estimated cost before confirming

### Using Templates

Templates help you send consistent messages quickly:

1. Navigate to the "Templates" tab
2. Browse available templates
3. Click "Use Template" to populate the message field
4. Variables in templates (e.g., `{name}`) should be replaced with actual values

## Phone Number Format

All phone numbers must be in **E.164 format**:
- Start with `+` followed by country code
- No spaces, dashes, or parentheses
- Examples:
  - US: `+15551234567`
  - UK: `+447911123456`
  - Australia: `+61491570156`

The system will attempt to auto-format numbers, but E.164 is recommended.

## Cost Information

SMS pricing varies by destination country. Typical costs:
- US/Canada: $0.0075 per message
- UK: $0.0085 per message
- Other countries: Varies

Check your Sinch dashboard for exact pricing.

## API Endpoints

The SMS integration uses the Sinch REST API:

### Send Single Message
```
POST https://us.sms.api.sinch.com/xms/v1/{service_plan_id}/batches
```

### Send Bulk Messages
```
POST https://us.sms.api.sinch.com/xms/v1/{service_plan_id}/batches
```

### Check Message Status
```
GET https://us.sms.api.sinch.com/xms/v1/{service_plan_id}/batches/{batch_id}
```

## Features

### Message History
View all sent and received messages with:
- Delivery status
- Timestamps
- Cost per message
- Search and filtering

### Campaigns
Create and manage bulk SMS campaigns:
- Schedule sends for later
- Track delivery rates
- Monitor costs
- View detailed analytics

### Templates
Reusable message templates with:
- Variable placeholders
- Categories for organization
- Usage tracking
- Quick edit and send

### Analytics
Comprehensive SMS metrics:
- Total messages sent
- Delivery rate
- Response rate
- Cost analysis
- 30-day trends

## Development Mode

In development, the SMS functions return mock data without actually sending messages or charging your account. This allows you to:
- Test the UI and workflows
- See how analytics would work
- Develop features without costs

To enable real SMS sending, ensure:
1. Environment variables are set correctly
2. You have credits in your Sinch account
3. You're using valid phone numbers

## Error Handling

Common errors and solutions:

### Invalid Phone Number
**Error**: "Invalid phone number format"
**Solution**: Ensure number is in E.164 format with country code

### Authentication Failed
**Error**: 401 Unauthorized
**Solution**: Check your API token is correct and not expired

### Insufficient Credits
**Error**: Payment required
**Solution**: Add credits to your Sinch account

### Rate Limiting
**Error**: 429 Too Many Requests
**Solution**: Implement delays between bulk sends or upgrade your plan

## Best Practices

1. **Opt-In Compliance**: Only send messages to users who have opted in
2. **Unsubscribe Options**: Include opt-out instructions (e.g., "Reply STOP to unsubscribe")
3. **Time Zones**: Send messages during appropriate hours for recipients
4. **Message Length**: Keep messages under 160 characters to avoid multi-part charges
5. **Testing**: Always test with a small group before bulk sending
6. **Personalization**: Use templates with variables for better engagement
7. **Tracking**: Monitor delivery rates and adjust sending patterns

## Compliance

Ensure compliance with:
- **TCPA** (US): Telephone Consumer Protection Act
- **GDPR** (EU): Data protection regulations
- **CASL** (Canada): Anti-spam legislation
- Local telecommunications regulations

Key requirements:
- Prior express written consent
- Clear sender identification
- Opt-out mechanism
- Records of consent

## Troubleshooting

### Messages Not Sending
1. Check environment variables are set
2. Verify API credentials in Sinch dashboard
3. Ensure sufficient account balance
4. Check phone number format

### High Failure Rate
1. Verify phone numbers are active
2. Check for carrier blocks
3. Review message content for spam triggers
4. Verify sender ID is registered

### Analytics Not Updating
1. Messages may be in queue
2. Refresh the page
3. Check for network errors in console

## Support

For issues with:
- **Sinch API**: Contact Sinch support at https://www.sinch.com/support/
- **Application Integration**: Check this documentation or contact your development team

## Additional Resources

- [Sinch SMS API Documentation](https://developers.sinch.com/docs/sms/)
- [Sinch REST API Reference](https://developers.sinch.com/docs/sms/api-reference/)
- [E.164 Phone Number Format](https://en.wikipedia.org/wiki/E.164)
- [TCPA Compliance Guide](https://www.fcc.gov/document/tcpa-rules)

## Alternative SMS Providers

If you prefer a different SMS provider, the code can be adapted for:
- **Twilio**: Popular, well-documented API
- **MessageBird**: Good international coverage
- **Plivo**: Competitive pricing
- **SignalWire**: Modern platform with good features
- **AWS SNS**: Integrated with AWS services

To switch providers, modify `/lib/sms.ts` with the new API endpoints and authentication method.