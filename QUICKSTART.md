# Quick Start Guide

Get Amazontracker running in 5 minutes!

## For Local Development (No APIs Needed)

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev

# 3. Open http://localhost:5173 in your browser
```

**Note**: Without API credentials, search and price fetching won't work. You can still manually add and track products.

---

## For Full Features (Search, Pricing, Alerts)

### Step 1: Get API Credentials (10 minutes)

**Amazon API:**
1. Go to [affiliate-program.amazon.com](https://affiliate-program.amazon.com)
2. Sign up for Amazon Associates
3. Get your Access Key, Secret Key, and Store ID
4. See [API_SETUP.md](API_SETUP.md) for details

**SendGrid (for email):**
1. Go to [sendgrid.com](https://sendgrid.com)
2. Sign up (free tier = 100 emails/day)
3. Get your API key
4. Verify a sender email
5. See [API_SETUP.md](API_SETUP.md) for details

### Step 2: Deploy to Netlify

1. **Push to GitHub:**
```bash
git add .
git commit -m "Amazon tracker with real prices and alerts"
git push origin main
```

2. **Connect to Netlify:**
   - Go to [netlify.com/drop](https://app.netlify.com/drop) OR [netlify.com](https://netlify.com) (new site from git)
   - For git method: select your GitHub repo
   - Wait for auto-deploy

3. **Add API Credentials:**
   - In Netlify dashboard → Site Settings → Build & Deploy → Environment
   - Add these variables:
     ```
     AMAZON_ACCESS_KEY=your_key_here
     AMAZON_SECRET_KEY=your_secret_here
     AMAZON_PARTNER_TAG=your-store-20
     SENDGRID_API_KEY=SG.your_key_here
     SENDGRID_FROM_EMAIL=your@email.com
     AWS_REGION=us-east-1
     ```
   - Click Save (site auto-redeploys)

### Step 3: Use Your Tracker

1. Open your Netlify site URL
2. Enter your email in **Alert Settings**
3. Search for **Amazon Products**
4. Add them to track
5. Use **Fetch Price** to get real prices
6. Get **email alerts** when prices change!

---

## Troubleshooting

### Search/Price Fetch Not Working
- ✅ Check API credentials in Netlify dashboard are correct
- ✅ Verify AWS_REGION is `us-east-1`
- ✅ Check Netlify function logs for errors

### Not Getting Email Alerts
- ✅ Verify email in Alert Settings
- ✅ Check that email is verified in SendGrid
- ✅ Look for emails in spam folder
- ✅ Check function logs for SendGrid errors

### Local Dev API Not Working
- Create `.env.local` file with credentials
- Use `netlify dev` instead of `npm run dev`
- Functions work locally this way

---

## Next Steps

- Read [API_SETUP.md](API_SETUP.md) for detailed API setup
- Read [DEPLOY.md](DEPLOY.md) for deployment options
- View [README.md](README.md) for full feature docs

---

**Questions?** Check the documentation in the repo or look at the setup guides.

**Ready to start?** Run `npm install && npm run dev` now!
