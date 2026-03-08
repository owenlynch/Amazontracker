# Deployment Guide for Amazontracker

## Prerequisites
- Node.js 16+ installed locally
- A GitHub account (optional but recommended)
- A Netlify account (free at [netlify.com](https://netlify.com))
- Amazon Product Advertising API credentials (see setup below)
- SendGrid account for email alerts (free tier available)

## Setup Guide

### 1. Get Amazon Product Advertising API Credentials

1. Go to [Amazon Product Advertising API Console](https://affiliate-program.amazon.com/)
2. Sign up for the Amazon Associates program (or log in if you have an account)
3. Once approved, go to your dashboard and navigate to **Product Advertising API**
4. Create API credentials:
   - **Access Key ID** (save this)
   - **Secret Access Key** (save this)
   - **Associate Tag** (use your Amazon Associates store ID)

> Note: Amazon requires you to make at least 3 approved transactions in 180 days to maintain API access. If you're just testing, the API will still work but may have limited results.

### 2. Set Up SendGrid for Email Alerts

1. Go to [sendgrid.com](https://sendgrid.com)
2. Sign up for a free account
3. Navigate to **Settings** → **API Keys**
4. Create a new API key with "Mail Send" permissions
5. Save your API key (you'll need it for Netlify)
6. Add a verified sender email:
   - Go to **Sender Authentication** → **Single Sender Verification**
   - Verify an email address that will send alerts
   - Save this email address

> **Free tier note**: SendGrid's free tier includes 100 emails/day, perfect for price tracking!

## Deploy to Netlify

### Option A: Git-Based Deployment (Recommended)

1. **Push to GitHub:**
```bash
git add .
git commit -m "Add Amazon price tracking with email alerts"
git push origin main
```

2. **Go to [netlify.com](https://app.netlify.com)**
   - Click **"New site from Git"**
   - Select **GitHub**
   - Select the **Amazontracker** repository

3. **Configure deployment settings:**
   - **Base directory**: (leave empty)
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`

4. **Add environment variables:**
   - Click **"Build & deploy"** → **"Environment"**
   - Click **"Edit variables"**
   - Add these variables:
     ```
     AMAZON_ACCESS_KEY=YOUR_ACCESS_KEY_ID
     AMAZON_SECRET_KEY=YOUR_SECRET_ACCESS_KEY
     AMAZON_PARTNER_TAG=YOUR_ASSOCIATE_TAG
     SENDGRID_API_KEY=YOUR_SENDGRID_API_KEY
     SENDGRID_FROM_EMAIL=your-verified-email@example.com
     AWS_REGION=us-east-1
     ```

5. Click **"Deploy site"**

### Option B: Drag & Drop

1. **Build locally:**
```bash
npm install
npm run build
```

2. Go to [app.netlify.com/drop](https://app.netlify.com/drop)
3. Drag the `dist` folder into the drop zone

> **Note**: Drag & drop won't use your environment variables, so you'll need API access differently. Use Option A for full functionality.

### Option C: Netlify CLI

```bash
# Install CLI
npm install -g netlify-cli

# Login
netlify login

# Deploy with environment variables
netlify deploy --prod --dir=dist --build
```

## Environment Variables Reference

| Variable | Description | Example |
|----------|-------------|---------|
| `AMAZON_ACCESS_KEY` | From Product Advertising API | `AKIAIOSFODNN7EXAMPLE` |
| `AMAZON_SECRET_KEY` | From Product Advertising API | `wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY` |
| `AMAZON_PARTNER_TAG` | Your Associates store ID | `mystore-20` |
| `SENDGRID_API_KEY` | SendGrid API key | `SG.abc123xyz789...` |
| `SENDGRID_FROM_EMAIL` | Verified sender email | `noreply@mytracker.com` |
| `AWS_REGION` | AWS region for API | `us-east-1` |

## Post-Deployment

### Test the API
1. Open your deployed site
2. Go to **Alert Settings** and enter your email
3. Use **Search Amazon Products** to find an item
4. Click **"Add to Track"**
5. Click **"Fetch Price"** to test the API
6. Update the price manually
7. Check your email for the alert!

### Custom Domain
1. In Netlify dashboard: **Site settings** → **Domain management**
2. Click **Add custom domain**
3. Follow DNS configuration

### Monitoring & Logs
- **Netlify Functions Logs**: Site settings → **Functions**
- **Deployment History**: **Deployments** tab
- **Build Logs**: **Builds** tab

## Troubleshooting

### "Search failed. Check that API credentials are configured."
- Verify environment variables are set correctly in Netlify
- Make sure the values don't have extra spaces
- Check AWS region is `us-east-1`

### "Email not sent"
- Verify SendGrid API key is correct
- Check that email address is verified in SendGrid
- Make sure threshold is set correctly (default 5%)

### "Product not found when fetching price"
- ASIN is required to fetch from Amazon API
- Search and add products through the search feature
- Some products may not be available through the API

### "Rate limit exceeded"
- Amazon API has request limits
- Try again after a few minutes
- Consider batching price checks

## Local Development

To test Netlify Functions locally:

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Start dev server with functions
netlify dev

# Site runs at http://localhost:8888
```

## Next Steps

- Set up automated price checks (cron jobs)
- Add a backend database for cloud sync
- Implement user authentication
- Add price trend charts
- Create mobile app with same backend

---

**Need help?** Check [Netlify docs](https://docs.netlify.com), [Amazon PA-API docs](https://webservices.amazon.com/paapi5/documentation/), or [SendGrid docs](https://docs.sendgrid.com)

