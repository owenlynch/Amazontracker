# API Setup Guide

This guide explains how to set up the required APIs for the Amazontracker to work with search, price fetching, and email alerts.

## Overview

The Amazontracker uses three main APIs:

1. **Amazon Product Advertising API** - Search products and fetch current prices
2. **SendGrid** - Send email alerts when prices change
3. **AWS SDK** - Used to communicate with Amazon's API (included in Netlify functions)

## Step 1: Amazon Product Advertising API

### What You'll Need
- Amazon Associates account (free to sign up)
- At least 3 approved sales in 180 days (or API works in test mode with limitations)
- Your Store ID (Associate Tag)

### Get Your Credentials

1. **Sign up for Amazon Associates** (if you don't have an account):
   - Go to [affiliate-program.amazon.com](https://affiliate-program.amazon.com)
   - Click "Join Now"
   - Follow the registration process
   - Wait for approval (usually within 24 hours)

2. **Get API Credentials**:
   - Log into your Amazon Associates account
   - Go to **Tools** → **Product Advertising API** (or search for it)
   - Click **Request Access** if you haven't already
   - Once approved, go to **Product Advertising API Dashboard**
   - Under **Your Security Credentials**, you'll find:
     - **Access Key ID** (starts with `AKIA...`)
     - **Secret Access Key** (long random string)
   - Save both of these securely

3. **Get Your Store ID (Associate Tag)**:
   - In your Associates dashboard, go to **Tools** → **General Links**
   - Look for your **Store ID** or **Associate Tag** (something like `mystore-20`)
   - This identifies your account for referrals

### Save Your Credentials
```
AMAZON_ACCESS_KEY = AKIAIOSFODNN7EXAMPLE
AMAZON_SECRET_KEY = wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY
AMAZON_PARTNER_TAG = mystore-20
AWS_REGION = us-east-1
```

> **⚠️ Important**: Keep your Secret Access Key private! Never commit it to GitHub.

## Step 2: SendGrid Email Service

### What You'll Need
- Email address (to send from)
- SendGrid free account

### Create SendGrid Account

1. **Sign Up** (free tier available):
   - Go to [sendgrid.com](https://sendgrid.com)
   - Click **Sign Up Free**
   - Create your account
   - Verify your email

2. **Get Your API Key**:
   - Log in to SendGrid dashboard
   - Go to **Settings** → **API Keys**
   - Click **Create API Key**
   - Name it something like "Amazontracker"
   - Select **Full Access** or just **Mail Send** permission
   - Click **Create & View**
   - **Copy and save the API key** (you'll only see it once!)

3. **Verify Your Sender Email**:
   - Go to **Sender Authentication**
   - Click **Verify a Single Sender**
   - Fill in your email details:
     - Email address (where alerts will come from)
     - Name: "Amazon Price Tracker" or your name
     - Address and other details
   - Click **Create**
   - SendGrid will send a verification email
   - Click the link in the email to verify

### Save Your Credentials
```
SENDGRID_API_KEY = SG.abc123xyz789_THE_FULL_KEY_HERE
SENDGRID_FROM_EMAIL = noreply@yourmail.com
```

**Free Tier Limits:**
- 100 emails per day
- Perfect for price tracking alerts!

## Step 3: Add Environment Variables to Netlify

Once you have all credentials, add them to your Netlify site:

### Via Netlify Web Dashboard

1. Go to [app.netlify.com](https://app.netlify.com)
2. Select your **Amazontracker** site
3. Go to **Site Settings** → **Build & Deploy** → **Environment**
4. Click **Edit Variables** (or button to add variables)
5. Add each variable:

| Variable Name | Value |
|---|---|
| `AMAZON_ACCESS_KEY` | Your Access Key ID from Amazon |
| `AMAZON_SECRET_KEY` | Your Secret Access Key from Amazon |
| `AMAZON_PARTNER_TAG` | Your Store ID |
| `AWS_REGION` | `us-east-1` |
| `SENDGRID_API_KEY` | Your SendGrid API key |
| `SENDGRID_FROM_EMAIL` | Your verified sender email |

6. Click **Save**
7. Netlify will redeploy your site with the new variables

### Via Netlify CLI

```bash
netlify env:set AMAZON_ACCESS_KEY "your_access_key_here"
netlify env:set AMAZON_SECRET_KEY "your_secret_key_here"
netlify env:set AMAZON_PARTNER_TAG "your-store-20"
netlify env:set SENDGRID_API_KEY "SG.abc123..."
netlify env:set SENDGRID_FROM_EMAIL "noreply@mail.com"
netlify env:set AWS_REGION "us-east-1"
```

### For Local Development

Create a file named `.env.local` in your project root:

```
AMAZON_ACCESS_KEY=your_access_key_here
AMAZON_SECRET_KEY=your_secret_key_here
AMAZON_PARTNER_TAG=your-store-20
SENDGRID_API_KEY=SG.abc123...
SENDGRID_FROM_EMAIL=noreply@mail.com
AWS_REGION=us-east-1
```

> ⚠️ Never commit `.env.local` to GitHub! Add it to `.gitignore`

Then run:
```bash
netlify dev
```

## Testing Your Setup

### Test 1: Search for a Product
1. Open your deployed site
2. Enter a product name (e.g., "wireless headphones")
3. Click **Search**
4. If it works, you'll see search results

**If it fails:**
- Check AMAZON credentials in Netlify dashboard
- Verify AWS_REGION is set to us-east-1
- Check Netlify Functions logs for errors

### Test 2: Fetch Price
1. Search for and add a product
2. Make sure it has an ASIN
3. Click **Fetch Price**
4. Price should update automatically

**If it fails:**
- Verify ASIN is present (search adds it automatically)
- Check Amazon API quota
- Look at function logs in Netlify

### Test 3: Email Alert
1. Add your email in **Alert Settings**
2. Set alert threshold (e.g., 5%)
3. Manually update a product's price
4. If change is > threshold, email should be sent

**If no email:**
- Check inbox and spam folder
- Verify SENDGRID_FROM_EMAIL is the verified email
- Check SENDGRID_API_KEY is correct
- Look at function logs for errors

## API Limits & Quotas

### Amazon Product Advertising API
- Requests: ~5 per second
- Monthly limit: Depends on your tier
- Free tier: Limited, but sufficient for personal use

### SendGrid
- **Free tier**: 100 emails/day
- **Pro tier**: Unlimited (paid)
- Single daily digests count as 1 email

## Troubleshooting

### "InvalidSignatureException" error
- **Cause**: Secret key is incorrect or malformed
- **Fix**: Double-check your AMAZON_SECRET_KEY is exactly correct
- **Note**: Copy from AWS dashboard, not email

### "Access Denied - Invalid Associate Tag"
- **Cause**: AMAZON_PARTNER_TAG is wrong
- **Fix**: Use your actual Store ID from Associates dashboard
- **Format**: Should end with `-20` (e.g., `mystore-20`)

### Email not sending
- **Cause**: SendGrid API key invalid or email not verified
- **Fix**: 
  1. Get a fresh API key from SendGrid
  2. Verify sender email in SendGrid dashboard
  3. Use the verified email in SENDGRID_FROM_EMAIL

### "Rate limit exceeded"
- **Cause**: Too many API calls too quickly
- **Fix**: Wait a few minutes and try again
- **Note**: Amazon rate limits are ~5 requests/second

### Search returns no results
- **Cause**: API credentials not loaded or product doesn't exist
- **Fix**: 
  1. Check environment variables are set
  2. Try a common product
  3. Check API logs

## More Help

- **Amazon PA-API Docs**: https://webservices.amazon.com/paapi5/documentation/
- **SendGrid API Docs**: https://docs.sendgrid.com/
- **Netlify Docs**: https://docs.netlify.com
- **AWS SDK for JavaScript**: https://docs.aws.amazon.com/sdk-for-javascript/

## Security Best Practices

1. **Never** share your API keys
2. **Never** commit keys to GitHub
3. Use Netlify's environment variables, not `.env` in production
4. Rotate SendGrid API keys quarterly
5. Monitor your Amazon Associates account for unusual activity
6. Set up SendGrid email alerts for suspicious activity

---

That's all! You're ready to deploy. See [DEPLOY.md](DEPLOY.md) for deployment instructions.
